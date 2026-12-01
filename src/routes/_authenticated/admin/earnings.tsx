import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { IndianRupee, Loader2, Wallet, ArrowDownCircle, ArrowUpCircle, CheckCircle2, Download, Sparkles } from "lucide-react";
import { useSession } from "@/lib/session";
import {
  fetchIncomingPayments, fetchPayouts, markPayoutPaid, downloadCsv, fetchProfileRevenue, fetchInFlightHallBookings,
  type IncomingPayment, type PayoutRow, type PayoutSource, type ProfileRevenueRow, type InFlightBookingRow,
} from "@/lib/admin";

export const Route = createFileRoute("/_authenticated/admin/earnings")({
  head: () => ({ meta: [{ title: "Earnings — EventOrbit Nova" }, { name: "robots", content: "noindex" }] }),
  component: EarningsPage,
});

const SOURCE_LABEL: Record<string, string> = { hall: "Hall booking", worker: "Worker task", vendor: "Vendor task", venue: "Hall booking" };
const SOURCE_STYLE: Record<string, string> = {
  hall: "bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300",
  worker: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  vendor: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  venue: "bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300",
};

const FEATURE_LABEL: Record<string, string> = {
  profile_activation: "Profile link activation", subscription_first: "Subscription — starter",
  subscription_monthly: "Subscription — monthly", subscription_6month: "Subscription — 6 months", subscription_annual: "Subscription — annual",
};

function money(n: number) { return `₹${Number(n || 0).toLocaleString("en-IN")}`; }

// Google Play's service fee (15% tier) — only used to show an approximate net amount for Play payments.
const PLAY_FEE = 0.15;

function EarningsPage() {
  const { user } = useSession();
  const qc = useQueryClient();
  const [tab, setTab] = useState<"incoming" | "profile" | "payouts" | "inflight">("incoming");

  const incoming = useQuery({ queryKey: ["admin-incoming-payments"], queryFn: fetchIncomingPayments });
  const profileRevenue = useQuery({ queryKey: ["admin-profile-revenue"], queryFn: fetchProfileRevenue });
  const payouts = useQuery({ queryKey: ["admin-payouts"], queryFn: fetchPayouts });
  const inFlight = useQuery({ queryKey: ["admin-inflight-bookings"], queryFn: fetchInFlightHallBookings });

  const totalIncoming = (incoming.data ?? []).reduce((s, p) => s + Number(p.amount || 0), 0);
  const totalCommission = (incoming.data ?? []).reduce((s, p) => s + Number(p.commission_amount || 0), 0);
  const paidProfileRows = (profileRevenue.data ?? []).filter((p) => p.status === "paid");
  // Link-activation (one-time) and Pro-plan (monthly/annual subscription)
  // are two different products with two different totals — kept separate
  // here instead of one merged "profile revenue" number.
  const totalLinkActivation = paidProfileRows.filter((p) => p.feature_type === "profile_activation").reduce((s, p) => s + Number(p.amount || 0), 0);
  const totalProPlan = paidProfileRows.filter((p) => p.feature_type !== "profile_activation").reduce((s, p) => s + Number(p.amount || 0), 0);
  const totalProfileRevenue = totalLinkActivation + totalProPlan;
  const totalPlatformRevenue = totalCommission + totalProfileRevenue;
  const pendingPayouts = (payouts.data ?? []).filter((p) => p.status === "pending");
  const totalPendingPayoutAmount = pendingPayouts.reduce((s, p) => s + Number(p.amount || 0), 0);
  // How much has actually gone out to each role, split by role, so
  // admin can see "worker la kiti dile, vendor la kiti dile" etc,
  // not just one lump "pending payouts" figure.
  const paidByRole = (payouts.data ?? []).filter((p) => p.status === "paid").reduce((acc, p) => {
    acc[p.source] = (acc[p.source] ?? 0) + Number(p.amount || 0);
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl md:text-3xl font-bold tracking-tight">
          <IndianRupee className="h-7 w-7 text-brand-violet" /> Earnings
        </h1>
        <p className="mt-1 text-muted-foreground">Every payment that's actually cleared — booking commission (Razorpay), profile-link activations and subscriptions (website or Google Play) — and what the platform still owes out to workers, vendors and venue owners.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={ArrowDownCircle} label="Total collected" value={money(totalIncoming)} tone="text-emerald-600" />
        <StatCard icon={IndianRupee} label="Booking commission" value={money(totalCommission)} tone="text-brand-violet" />
        <StatCard icon={ArrowUpCircle} label="Pending payouts" value={money(totalPendingPayoutAmount)} sub={`${pendingPayouts.length} unpaid`} tone="text-rose-600" />
        <StatCard icon={Wallet} label="Bookings in progress" value={String((inFlight.data ?? []).length)} sub="advance/final price pending" tone="text-sky-600" />
        <StatCard icon={Sparkles} label="Link activation revenue" value={money(totalLinkActivation)} tone="text-amber-600" />
        <StatCard icon={Sparkles} label="Pro plan revenue" value={money(totalProPlan)} tone="text-amber-600" />
        <StatCard icon={IndianRupee} label="Overall platform revenue" value={money(totalPlatformRevenue)} tone="text-brand-violet" />
      </div>
      <div className="rounded-2xl border border-brand-violet/30 bg-brand-violet/5 p-4 text-sm space-y-1.5">
        <div>
          <span className="font-semibold text-foreground">Overall earning: {money(totalPlatformRevenue)}</span>
          <span className="text-muted-foreground"> = booking commission ({money(totalCommission)}) + link activation ({money(totalLinkActivation)}) + Pro plan ({money(totalProPlan)}).</span>
        </div>
        <div className="text-muted-foreground">Booking commission is the platform's cut of a booking payment — the rest ({money(totalIncoming - totalCommission)}) is owed out to the venue/vendor/worker. Link activation and Pro-plan revenue are 100% the platform's, nothing owed out.</div>
        {Object.keys(paidByRole).length > 0 && (
          <div className="text-muted-foreground">
            Paid out so far — {Object.entries(paidByRole).map(([role, amt], i) => (
              <span key={role}>{i > 0 && ", "}<span className="capitalize font-medium text-foreground">{role}</span>: {money(amt)}</span>
            ))}.
          </div>
        )}
      </div>

      <div className="flex gap-1.5 rounded-full border border-border bg-card p-1 text-sm w-fit">
        {(["incoming", "profile", "payouts", "inflight"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 font-semibold transition ${tab === t ? "bg-brand-violet text-white" : "text-muted-foreground hover:bg-accent"}`}>
            {t === "incoming" ? "Booking payments" : t === "profile" ? "Profile & subscriptions" : t === "payouts" ? "Payouts owed" : "In progress"}
          </button>
        ))}
      </div>

      {tab === "incoming" ? (
        <IncomingTable rows={incoming.data ?? []} isLoading={incoming.isLoading} />
      ) : tab === "profile" ? (
        <ProfileRevenueTable rows={profileRevenue.data ?? []} isLoading={profileRevenue.isLoading} />
      ) : tab === "payouts" ? (
        <PayoutsTable rows={payouts.data ?? []} isLoading={payouts.isLoading} adminUserId={user?.id ?? ""}
          onPaid={() => qc.invalidateQueries({ queryKey: ["admin-payouts"] })} />
      ) : (
        <InFlightTable rows={inFlight.data ?? []} isLoading={inFlight.isLoading} onGoToPayout={() => setTab("payouts")} />
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, tone }: { icon: React.ElementType; label: string; value: string; sub?: string; tone: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className={`h-4 w-4 ${tone}`} /> {label}</div>
      <div className="mt-1.5 text-2xl font-bold">{value}</div>
      {sub && <div className="mt-0.5 text-xs text-muted-foreground">{sub}</div>}
    </div>
  );
}

function IncomingTable({ rows, isLoading }: { rows: IncomingPayment[]; isLoading: boolean }) {
  if (isLoading) return <LoadingBlock />;
  if (rows.length === 0) return <EmptyBlock text="No payments have cleared yet." />;
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <div className="flex justify-end p-3">
        <button onClick={() => downloadCsv("incoming-payments.csv", rows as never)} className="text-xs font-semibold text-brand-violet hover:underline">Download CSV</button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <th className="px-5 py-3">Source</th>
            <th className="px-5 py-3">Details</th>
            <th className="px-5 py-3">Amount</th>
            <th className="px-5 py-3">Commission</th>
            <th className="px-5 py-3">Razorpay ID</th>
            <th className="px-5 py-3">Paid at</th>
            <th className="px-5 py-3">Receipt</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={`${r.source}-${r.id}`} className="border-b border-border last:border-0">
              <td className="px-5 py-3"><span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${SOURCE_STYLE[r.source]}`}>{SOURCE_LABEL[r.source]}</span></td>
              <td className="px-5 py-3 font-medium">{r.title}</td>
              <td className="px-5 py-3 font-semibold">{money(r.amount)}</td>
              <td className="px-5 py-3 text-muted-foreground">{r.commission_amount > 0 ? money(r.commission_amount) : "—"}</td>
              <td className="px-5 py-3 text-muted-foreground font-mono text-xs">{r.razorpay_payment_id || "—"}</td>
              <td className="px-5 py-3 text-muted-foreground">{r.paid_at ? new Date(r.paid_at).toLocaleString("en-IN") : "—"}</td>
              <td className="px-5 py-3">
                <Link to="/receipt/$type/$id" params={{ type: r.source, id: r.id }} target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-violet hover:underline">
                  <Download className="h-3.5 w-3.5" /> View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProfileRevenueTable({ rows: allRows, isLoading }: { rows: ProfileRevenueRow[]; isLoading: boolean }) {
  const [source, setSource] = useState<"all" | "website" | "google_play">("all");
  if (isLoading) return <LoadingBlock />;
  if (allRows.length === 0) return <EmptyBlock text="No profile-link or subscription payments yet." />;
  const rows = allRows.filter((r) => source === "all" || (source === "google_play" ? r.payment_source === "google_play" : r.payment_source !== "google_play"));
  const playPaid = allRows.filter((r) => r.payment_source === "google_play" && r.status === "paid");
  const playGross = playPaid.reduce((s, r) => s + Number(r.amount || 0), 0);
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "website", "google_play"] as const).map((s) => (
            <button key={s} onClick={() => setSource(s)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${source === s ? "bg-brand-violet text-white" : "border border-input hover:bg-accent"}`}>
              {s === "all" ? "All sources" : s === "website" ? "Website" : "Google Play"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          {playPaid.length > 0 && (
            <span className="text-xs text-muted-foreground">Google Play: {money(playGross)} gross · ≈ {money(Math.round(playGross * (1 - PLAY_FEE)))} after Google's fee</span>
          )}
          <button onClick={() => downloadCsv("profile-revenue.csv", rows as never)} className="text-xs font-semibold text-brand-violet hover:underline">Download CSV</button>
        </div>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <th className="px-5 py-3">Role</th>
            <th className="px-5 py-3">Name</th>
            <th className="px-5 py-3">Feature</th>
            <th className="px-5 py-3">Source</th>
            <th className="px-5 py-3">Amount</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Payment / order ID</th>
            <th className="px-5 py-3">Date</th>
            <th className="px-5 py-3">Receipt</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-border last:border-0">
              <td className="px-5 py-3 capitalize"><span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${SOURCE_STYLE[r.role]}`}>{r.role}</span></td>
              <td className="px-5 py-3 font-medium">{r.entity_name}</td>
              <td className="px-5 py-3 text-muted-foreground">{FEATURE_LABEL[r.feature_type] ?? r.feature_type}</td>
              <td className="px-5 py-3 text-muted-foreground">{r.payment_source === "google_play" ? "Google Play" : "Website"}</td>
              <td className="px-5 py-3 font-semibold">
                {money(r.amount)}
                {r.payment_source === "google_play" && Number(r.amount) > 0 && (
                  <div className="text-[11px] font-normal text-muted-foreground">≈ {money(Math.round(Number(r.amount) * (1 - PLAY_FEE)))} after Google's fee</div>
                )}
              </td>
              <td className="px-5 py-3">
                {r.status === "paid" ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-xs font-semibold"><CheckCircle2 className="h-3.5 w-3.5" /> Paid</span>
                ) : (
                  <span className="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 px-2.5 py-0.5 text-[11px] font-semibold capitalize">{r.status}</span>
                )}
              </td>
              <td className="px-5 py-3 text-muted-foreground font-mono text-xs">{(r.payment_source === "google_play" ? r.play_order_id : r.razorpay_payment_id) || "—"}</td>
              <td className="px-5 py-3 text-muted-foreground">{new Date(r.created_at).toLocaleString("en-IN")}</td>
              <td className="px-5 py-3">
                {r.status === "paid" && (
                  <Link to="/receipt/$type/$id" params={{ type: "profile", id: r.id }} target="_blank"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-violet hover:underline">
                    <Download className="h-3.5 w-3.5" /> View
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InFlightTable({ rows, isLoading, onGoToPayout }: { rows: InFlightBookingRow[]; isLoading: boolean; onGoToPayout: () => void }) {
  const STAGE_LABEL: Record<InFlightBookingRow["stage"], string> = {
    awaiting_advance: "Waiting on advance",
    awaiting_final_price: "Advance received — needs final price",
    awaiting_balance: "Waiting on balance payment",
  };
  const STAGE_STYLE: Record<InFlightBookingRow["stage"], string> = {
    awaiting_advance: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
    awaiting_final_price: "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300",
    awaiting_balance: "bg-violet-100 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
  };
  if (isLoading) return <div className="py-10 text-center text-muted-foreground"><Loader2 className="mx-auto h-6 w-6 animate-spin" /></div>;
  if (rows.length === 0) return <div className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">No hall bookings mid-flow right now — everything's either not yet confirmed or fully paid.</div>;
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden divide-y divide-border">
      {rows.map((r) => (
        <div key={r.id} className="p-5">
          {/* One card per booking — advance details, owner payout info, and
              status all sit together so nothing from a different booking
              (or a different stage of the same booking) can blur into it. */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="font-semibold">{r.venueName}</div>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STAGE_STYLE[r.stage]}`}>{STAGE_LABEL[r.stage]}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Advance</div>
              <div className="font-medium">{r.advanceAmount ? `${money(r.advanceAmount)} requested` : "—"}</div>
              <div className="text-xs text-muted-foreground">{money(r.advancePaid)} paid</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Final price</div>
              <div className="font-medium">{r.finalAmount != null ? money(r.finalAmount) : "Not set yet"}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Confirmed on</div>
              <div className="font-medium">{new Date(r.createdAt).toLocaleDateString("en-IN")}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-muted-foreground">Commission cut</div>
              <div className="font-medium">{r.commissionAmount != null ? `− ${money(r.commissionAmount)}` : "—"}</div>
            </div>
          </div>

          {/* This block is the actual "what to do next" — once the advance's
              commission has been charged, this is exactly what "Payouts owed"
              shows for this booking's advance row: who to pay, on what UPI id,
              how much (net of commission), and whether it's already been sent. */}
          {r.netPayoutAmount != null ? (
            <div className="mt-3 rounded-xl border border-violet-200 dark:border-violet-900 bg-violet-50 dark:bg-violet-950/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-muted-foreground">Send net amount to venue owner</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-brand-violet">{money(r.netPayoutAmount)}</span>
                  <span className="text-sm text-muted-foreground">to {r.ownerName ?? "venue owner"}</span>
                </div>
                <div className="text-xs font-mono text-muted-foreground mt-0.5">
                  UPI: {r.ownerUpiId ?? <span className="text-red-600 dark:text-red-400 font-sans font-semibold">not set — ask the venue owner to add one</span>}
                </div>
              </div>
              {r.payoutStatus === "paid" ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-xs font-semibold"><CheckCircle2 className="h-3.5 w-3.5" /> Already sent</span>
              ) : (
                <button onClick={onGoToPayout} className="rounded-lg bg-brand-violet text-white text-xs font-semibold px-3 py-1.5 hover:opacity-90">
                  Mark as paid in Payouts owed →
                </button>
              )}
            </div>
          ) : r.stage === "awaiting_balance" || r.stage === "awaiting_final_price" ? (
            <div className="mt-3 rounded-xl border border-dashed border-border px-4 py-3 text-xs text-muted-foreground">
              {r.stage === "awaiting_final_price" ? "Commission and payout will show here once the venue sets the final price." : "Payout details are still being calculated — refresh in a moment."}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function PayoutsTable({ rows, isLoading, adminUserId, onPaid }: { rows: PayoutRow[]; isLoading: boolean; adminUserId: string; onPaid: () => void }) {
  const [marking, setMarking] = useState<PayoutRow | null>(null);
  const [reference, setReference] = useState("");
  const [busy, setBusy] = useState(false);

  async function confirmMark() {
    if (!marking) return;
    if (!reference.trim()) { toast.error("Enter the UPI transaction reference before confirming — this is what shows on the receipt."); return; }
    setBusy(true);
    try {
      await markPayoutPaid(marking.source as PayoutSource, marking.id, reference.trim(), adminUserId);
      toast.success("Marked as paid");
      setMarking(null); setReference("");
      onPaid();
    } catch (e) { toast.error((e as Error).message); }
    finally { setBusy(false); }
  }

  if (isLoading) return <LoadingBlock />;
  if (rows.length === 0) return <EmptyBlock text="No payouts yet." />;

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <div className="flex justify-end p-3">
          <button onClick={() => downloadCsv("payouts.csv", rows as never)} className="text-xs font-semibold text-brand-violet hover:underline">Download CSV</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3">Owed to</th>
              <th className="px-5 py-3">Details</th>
              <th className="px-5 py-3">Pay via UPI</th>
              <th className="px-5 py-3">Amount</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Reference</th>
              <th className="px-5 py-3">Receipt</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.source}-${r.id}`} className="border-b border-border last:border-0">
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${SOURCE_STYLE[r.source]}`}>{r.source}</span>
                  <div className="mt-1 font-medium">{r.recipientName}</div>
                </td>
                {/* title already carries " — Advance"/" — Balance"/" — Full settlement" for venue
                    rows (see fetchPayouts), so two payouts for the same booking never read as one line. */}
                <td className="px-5 py-3 font-medium">{r.title}</td>
                <td className="px-5 py-3">
                  {r.recipientUpiId ? (
                    <span className="font-mono text-xs">{r.recipientUpiId}</span>
                  ) : (
                    <span className="rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 px-2.5 py-0.5 text-[11px] font-semibold">Not set yet</span>
                  )}
                </td>
                <td className="px-5 py-3 font-semibold">{money(r.amount)}</td>
                <td className="px-5 py-3">
                  {r.status === "paid" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 text-xs font-semibold"><CheckCircle2 className="h-3.5 w-3.5" /> Paid</span>
                  ) : r.status === "cancelled" ? (
                    <span className="rounded-full bg-muted text-muted-foreground px-2.5 py-0.5 text-[11px] font-semibold" title={r.notes ?? undefined}>Cancelled (refunded)</span>
                  ) : r.status === "clawback_required" ? (
                    <span className="rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300 px-2.5 py-0.5 text-[11px] font-semibold" title={r.notes ?? undefined}>⚠ Recover — already paid, now refunded</span>
                  ) : (
                    <span className="rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 px-2.5 py-0.5 text-[11px] font-semibold">Pending</span>
                  )}
                </td>
                <td className="px-5 py-3 text-muted-foreground text-xs">{r.payout_reference || "—"}</td>
                <td className="px-5 py-3">
                  {r.source === "venue" && r.status === "paid" && (
                    <Link to="/receipt/$type/$id" params={{ type: "venue-payout", id: r.id }} target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-violet hover:underline">
                      <Download className="h-3.5 w-3.5" /> View
                    </Link>
                  )}
                </td>
                <td className="px-5 py-3">
                  {r.status === "pending" && (
                    <button onClick={() => { setMarking(r); setReference(""); }} className="rounded-full border border-input px-3 py-1.5 text-xs font-semibold hover:bg-accent">
                      Mark as paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {marking && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setMarking(null)}>
          <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="flex items-center gap-2 font-semibold"><Wallet className="h-4 w-4 text-brand-violet" /> Mark payout as paid</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{marking.recipientName} — {marking.title} — {money(marking.amount)}</p>
            {marking.recipientUpiId ? (
              <p className="mt-1 text-sm font-mono text-foreground">UPI: {marking.recipientUpiId}</p>
            ) : (
              <p className="mt-1 text-xs font-semibold text-rose-700 dark:text-rose-400">This person hasn't added their UPI ID yet — ask them to set it in their Settings before you send anything.</p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">Confirm you've sent this via UPI outside the platform, then record the transaction ID here — {marking.recipientName} will see this exact reference on their receipt.</p>
            <input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="UPI transaction reference (required)"
              className="mt-3 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:border-brand-violet" />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setMarking(null)} className="rounded-full border border-input px-4 py-2 text-sm font-semibold hover:bg-accent">Cancel</button>
              <button onClick={confirmMark} disabled={busy || !reference.trim()} className="inline-flex items-center gap-1.5 rounded-full btn-brand btn-brand-hover px-4 py-2 text-sm font-semibold disabled:opacity-50">
                {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Confirm paid
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function LoadingBlock() {
  return <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground"><Loader2 className="mx-auto mb-2 h-5 w-5 animate-spin" /> Loading…</div>;
}
function EmptyBlock({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center text-sm text-muted-foreground">{text}</div>;
}
