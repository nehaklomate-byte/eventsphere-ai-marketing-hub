// Path: supabase/functions/google-play-billing/index.ts   (NEW function)
// Deploy with "Verify JWT" switched OFF — Google's Pub/Sub cannot send a
// Supabase login token. App calls are still checked: the user's own login
// token is verified inside the function.
//
// Google Play billing for the Android app (EventOrbit Nova):
//  1) App → { action: "verify", kind: "subs" | "inapp", product_id, purchase_token,
//            price_micros?, currency? }   (with the user's Authorization header)
//     Checks the purchase with Google, acknowledges it, updates the same
//     subscription_active / subscription_expires_at (or public_profile_active)
//     the website uses, and records the payment (payment_source = google_play).
//  2) Google Real-time developer notifications (Cloud Pub/Sub push to
//     .../functions/v1/google-play-billing?token=<PLAY_RTDN_TOKEN>):
//     renewals, cancellations, grace period, account hold, expiry, refunds.
//     Every notification is re-checked with Google's API, so the message body
//     itself is never trusted.
//
// Secrets (Edge Functions → Secrets):
//   GOOGLE_PLAY_SERVICE_ACCOUNT  full JSON key of the Google Cloud service account
//                                that has access to the app in Play Console
//   PLAY_RTDN_TOKEN              any long random text, also put in the Pub/Sub push URL
//   PLAY_PACKAGE_NAME            optional, defaults to com.eventorbitnova.app
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient, SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const PACKAGE = Deno.env.get("PLAY_PACKAGE_NAME") || "com.eventorbitnova.app";
const RTDN_TOKEN = Deno.env.get("PLAY_RTDN_TOKEN") || "";
const API = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" + PACKAGE;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

// ---- Product catalogue (must match Play Console) -------------------------
const SUBS: Record<string, "venue" | "vendor" | "worker"> = {
  sub_venue: "venue", sub_vendor: "vendor", sub_worker: "worker",
};
const INAPP: Record<string, { role: "venue" | "vendor" | "worker"; variant: string | null }> = {
  activation_venue: { role: "venue", variant: null },
  activation_vendor: { role: "vendor", variant: null },
  activation_agency_worker: { role: "worker", variant: "agency" },
  activation_individual_worker: { role: "worker", variant: "individual" },
};
const PLAN_FEATURE: Record<string, string> = {
  monthly: "subscription_monthly", "six-month": "subscription_6month", annual: "subscription_annual",
};
const STARTER_OFFER = "starter";
const ENTITLED = new Set(["SUBSCRIPTION_STATE_ACTIVE", "SUBSCRIPTION_STATE_IN_GRACE_PERIOD", "SUBSCRIPTION_STATE_CANCELED"]);
const PAID = new Set(["SUBSCRIPTION_STATE_ACTIVE", "SUBSCRIPTION_STATE_CANCELED"]);

const tableFor = (role: string) => (role === "venue" ? "halls" : role === "vendor" ? "vendors" : "workers");
const nameColFor = (role: string) => (role === "venue" ? "name" : role === "vendor" ? "business_name" : "full_name");

// ---- Google OAuth (service account → access token) ------------------------
let cachedToken: { token: string; exp: number } | null = null;

function b64url(data: Uint8Array | string): string {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function googleToken(): Promise<string> {
  if (cachedToken && cachedToken.exp > Date.now() + 60_000) return cachedToken.token;
  const raw = Deno.env.get("GOOGLE_PLAY_SERVICE_ACCOUNT");
  if (!raw) throw new Error("GOOGLE_PLAY_SERVICE_ACCOUNT secret is not set");
  const sa = JSON.parse(raw);
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64url(JSON.stringify({
    iss: sa.client_email, scope: "https://www.googleapis.com/auth/androidpublisher",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  }));
  const pem = (sa.private_key as string).replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned)));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: unsigned + "." + b64url(sig) }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error("Google auth failed: " + (body.error_description || body.error || res.status));
  cachedToken = { token: body.access_token, exp: Date.now() + (body.expires_in ?? 3600) * 1000 };
  return cachedToken.token;
}

async function play(path: string, method = "GET", body?: unknown) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: "Bearer " + (await googleToken()), "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) throw new Error("Google Play API " + res.status + ": " + (data?.error?.message || text));
  return data;
}

/** INR price of a subscription base plan from Play Console (null if not readable). */
async function basePlanPrice(productId: string, basePlanId: string): Promise<{ amount: number; currency: string } | null> {
  try {
    const sub = await play(`/subscriptions/${encodeURIComponent(productId)}`);
    const plan = (sub.basePlans ?? []).find((p: { basePlanId: string }) => p.basePlanId === basePlanId);
    const cfg = (plan?.regionalConfigs ?? []).find((c: { regionCode: string }) => c.regionCode === "IN") ?? plan?.regionalConfigs?.[0];
    if (!cfg?.price) return null;
    return { amount: Number(cfg.price.units ?? 0) + Number(cfg.price.nanos ?? 0) / 1e9, currency: cfg.price.currencyCode ?? "INR" };
  } catch {
    return null;
  }
}

// ---- Entitlement on halls / vendors / workers ------------------------------
async function applySubscriptionEntitlement(
  db: SupabaseClient, role: string, entityId: string, prevPlayExpiry: string | null, playExpiry: string | null, entitled: boolean,
) {
  const table = tableFor(role);
  const { data: entity } = await db.from(table).select("subscription_active, subscription_expires_at").eq("id", entityId).maybeSingle();
  if (!entity) return;
  const cur = entity.subscription_expires_at ? new Date(entity.subscription_expires_at).getTime() : 0;
  if (entitled && playExpiry) {
    const next = Math.max(cur, new Date(playExpiry).getTime());
    await db.from(table).update({ subscription_active: true, subscription_expires_at: new Date(next).toISOString() }).eq("id", entityId);
    return;
  }
  // Not entitled any more (account hold, expired, refunded). Only take access away if the
  // current access came from this Play subscription — never cut time paid on the website.
  const fromThisSub = prevPlayExpiry && Math.abs(cur - new Date(prevPlayExpiry).getTime()) < 1000;
  if (fromThisSub) {
    const now = Date.now();
    await db.from(table).update({ subscription_active: false, subscription_expires_at: new Date(Math.min(cur, now)).toISOString() }).eq("id", entityId);
  }
}

async function recordPayment(db: SupabaseClient, row: Record<string, unknown>) {
  const { error } = await db.from("public_profile_payments").insert(row);
  if (error && error.code !== "23505") throw new Error(error.message); // 23505 = this order is already recorded
}

// ---- Subscriptions --------------------------------------------------------
async function syncSubscription(db: SupabaseClient, token: string, opts: { userId?: string; productHint?: string; clientPrice?: number; clientCurrency?: string } = {}) {
  const g = await play(`/purchases/subscriptionsv2/tokens/${encodeURIComponent(token)}`);
  const line = (g.lineItems ?? [])[0] ?? {};
  const productId: string = line.productId ?? opts.productHint ?? "";
  const role = SUBS[productId];
  if (!role) throw new Error("Unknown subscription product: " + productId);
  const basePlanId: string | null = line.offerDetails?.basePlanId ?? null;
  const offerId: string | null = line.offerDetails?.offerId ?? null;
  const expiry: string | null = line.expiryTime ?? null;
  const autoRenewing = !!line.autoRenewingPlan?.autoRenewEnabled;
  const state: string = g.subscriptionState ?? "SUBSCRIPTION_STATE_UNSPECIFIED";
  const ownerId: string | undefined = g.externalAccountIdentifiers?.obfuscatedExternalAccountId;
  const entityId: string | undefined = g.externalAccountIdentifiers?.obfuscatedExternalProfileId;
  if (!ownerId || !entityId) throw new Error("Purchase is not linked to an EventOrbit Nova account");
  if (opts.userId && opts.userId !== ownerId) throw new Error("This purchase belongs to another account");

  const { data: entity } = await db.from(tableFor(role)).select("id, owner_id").eq("id", entityId).maybeSingle();
  if (!entity || entity.owner_id !== ownerId) throw new Error("Profile not found for this purchase");

  const { data: prev } = await db.from("play_subscriptions").select("expiry_time").eq("purchase_token", token).maybeSingle();
  await db.from("play_subscriptions").upsert({
    purchase_token: token, owner_id: ownerId, role, entity_id: entityId, product_id: productId,
    base_plan_id: basePlanId, offer_id: offerId, state, expiry_time: expiry, auto_renewing: autoRenewing,
    latest_order_id: g.latestOrderId ?? null, linked_purchase_token: g.linkedPurchaseToken ?? null,
    acknowledged: g.acknowledgementState === "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED", updated_at: new Date().toISOString(),
  });

  // A plan change (upgrade / downgrade) creates a new token; the old one is replaced, not cancelled.
  if (g.linkedPurchaseToken) {
    await db.from("play_subscriptions").update({ state: "SUPERSEDED", updated_at: new Date().toISOString() }).eq("purchase_token", g.linkedPurchaseToken);
  }
  const { data: replacedBy } = await db.from("play_subscriptions").select("purchase_token").eq("linked_purchase_token", token).limit(1);
  const superseded = (replacedBy ?? []).length > 0;

  const entitled = ENTITLED.has(state) && !!expiry && new Date(expiry).getTime() > Date.now();
  if (!superseded) await applySubscriptionEntitlement(db, role, entityId, prev?.expiry_time ?? null, expiry, entitled);

  // Payment record — one per Google order (first purchase and every renewal).
  const orderId: string | undefined = g.latestOrderId;
  if (orderId && PAID.has(state)) {
    const isInitial = !orderId.includes("..");
    const isStarterTrial = isInitial && offerId === STARTER_OFFER;
    const price = isStarterTrial ? { amount: 0, currency: "INR" }
      : (await basePlanPrice(productId, basePlanId ?? "")) ?? (opts.clientPrice != null ? { amount: opts.clientPrice, currency: opts.clientCurrency ?? "INR" } : { amount: 0, currency: "INR" });
    await recordPayment(db, {
      owner_id: ownerId, role, entity_id: entityId, amount: price.amount, currency: price.currency, status: "paid",
      feature_type: isStarterTrial ? "subscription_first" : (PLAN_FEATURE[basePlanId ?? ""] ?? "subscription_monthly"),
      payment_source: "google_play", play_order_id: orderId, play_purchase_token: token,
      play_product_id: productId, play_base_plan_id: basePlanId,
    });
  }

  if (g.acknowledgementState === "ACKNOWLEDGEMENT_STATE_PENDING" && PAID.has(state)) {
    await play(`/purchases/subscriptions/${encodeURIComponent(productId)}/tokens/${encodeURIComponent(token)}:acknowledge`, "POST", {});
  }
  return { role, entity_id: entityId, state, entitled, expiry_time: expiry, auto_renewing: autoRenewing };
}

// ---- One-time activation products ----------------------------------------
function slugify(base: string): string {
  return (base || "profile").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 40);
}

async function syncActivation(db: SupabaseClient, productId: string, token: string, opts: { userId?: string; clientPrice?: number; clientCurrency?: string } = {}) {
  const meta = INAPP[productId];
  if (!meta) throw new Error("Unknown product: " + productId);
  const p = await play(`/purchases/products/${encodeURIComponent(productId)}/tokens/${encodeURIComponent(token)}`);
  const ownerId: string | undefined = p.obfuscatedExternalAccountId;
  const entityId: string | undefined = p.obfuscatedExternalProfileId;
  if (!ownerId || !entityId) throw new Error("Purchase is not linked to an EventOrbit Nova account");
  if (opts.userId && opts.userId !== ownerId) throw new Error("This purchase belongs to another account");
  if (p.purchaseState !== 0) return { state: p.purchaseState === 2 ? "PENDING" : "CANCELLED", activated: false };

  const table = tableFor(meta.role);
  const nameCol = nameColFor(meta.role);
  const { data: entity } = await db.from(table).select(`id, owner_id, slug, public_profile_active, ${nameCol}`).eq("id", entityId).maybeSingle();
  if (!entity || entity.owner_id !== ownerId) throw new Error("Profile not found for this purchase");

  let slug = entity.slug as string | null;
  if (!entity.public_profile_active) {
    if (!slug) slug = `${meta.role}-${slugify(String((entity as Record<string, unknown>)[nameCol] ?? "profile"))}-${Math.random().toString(36).slice(2, 7)}`;
    const { error } = await db.from(table).update({ public_profile_active: true, public_profile_activated_at: new Date().toISOString(), slug }).eq("id", entityId);
    if (error) throw new Error(error.message);
  }
  await recordPayment(db, {
    owner_id: ownerId, role: meta.role, entity_id: entityId, entity_variant: meta.variant, status: "paid",
    amount: opts.clientPrice ?? 0, currency: opts.clientCurrency ?? "INR", feature_type: "profile_activation",
    payment_source: "google_play", play_order_id: p.orderId ?? null, play_purchase_token: token, play_product_id: productId,
  });
  if (p.acknowledgementState === 0) {
    await play(`/purchases/products/${encodeURIComponent(productId)}/tokens/${encodeURIComponent(token)}:acknowledge`, "POST", {});
  }
  return { state: "PURCHASED", activated: true, slug };
}

// ---- Refunds / revoked purchases (voided purchase notifications) ----------
async function handleVoided(db: SupabaseClient, v: { purchaseToken: string; orderId?: string; productType?: number }) {
  if (v.orderId) await db.from("public_profile_payments").update({ status: "refunded" }).eq("play_order_id", v.orderId);
  if (v.productType === 1) {
    await syncSubscription(db, v.purchaseToken);
    return;
  }
  // One-time activation refunded → public link switched off again (slug kept).
  const { data: pay } = await db.from("public_profile_payments").select("role, entity_id")
    .eq("play_purchase_token", v.purchaseToken).eq("feature_type", "profile_activation").limit(1).maybeSingle();
  if (pay) await db.from(tableFor(pay.role)).update({ public_profile_active: false }).eq("id", pay.entity_id);
}

// ---- HTTP entry point -----------------------------------------------------
serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const db = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  const url = new URL(req.url);

  try {
    // Google Pub/Sub push (real-time developer notifications)
    if (url.searchParams.has("token")) {
      if (!RTDN_TOKEN || url.searchParams.get("token") !== RTDN_TOKEN) return json({ error: "forbidden" }, 403);
      const envelope = await req.json();
      const data = envelope?.message?.data ? JSON.parse(atob(envelope.message.data)) : {};
      if (data.packageName && data.packageName !== PACKAGE) return json({ ok: true, ignored: "other package" });
      if (data.subscriptionNotification?.purchaseToken) {
        await syncSubscription(db, data.subscriptionNotification.purchaseToken, { productHint: data.subscriptionNotification.subscriptionId });
      } else if (data.oneTimeProductNotification?.purchaseToken) {
        const n = data.oneTimeProductNotification;
        if (n.notificationType === 1) await syncActivation(db, n.sku, n.purchaseToken); // ONE_TIME_PRODUCT_PURCHASED
      } else if (data.voidedPurchaseNotification?.purchaseToken) {
        await handleVoided(db, data.voidedPurchaseNotification);
      }
      return json({ ok: true });
    }

    // App call — the user's own login is required
    const authHeader = req.headers.get("Authorization") ?? "";
    const jwt = authHeader.replace(/^Bearer\s+/i, "");
    const { data: userData, error: userErr } = await db.auth.getUser(jwt);
    if (userErr || !userData?.user) return json({ error: "Not authenticated" }, 401);

    const body = await req.json();
    if (body.action !== "verify" || !body.purchase_token || !body.product_id) return json({ error: "Missing fields" }, 400);
    const price = body.price_micros != null ? Number(body.price_micros) / 1e6 : undefined;
    const result = body.kind === "inapp"
      ? await syncActivation(db, body.product_id, body.purchase_token, { userId: userData.user.id, clientPrice: price, clientCurrency: body.currency })
      : await syncSubscription(db, body.purchase_token, { userId: userData.user.id, productHint: body.product_id, clientPrice: price, clientCurrency: body.currency });
    return json({ success: true, ...result });
  } catch (e) {
    console.error(e);
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
