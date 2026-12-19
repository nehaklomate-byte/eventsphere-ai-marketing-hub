import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Your Account — EventOrbit Nova" },
      { name: "description", content: "How to request deletion of your EventOrbit Nova account and data." },
      { property: "og:title", content: "Delete Your Account — EventOrbit Nova" },
      { property: "og:url", content: "/delete-account" },
    ],
    links: [{ rel: "canonical", href: "/delete-account" }],
  }),
  component: () => (
    <LegalPage title="Delete Your Account">
      <p>
        You can ask us to delete your EventOrbit Nova account and personal data at any time. Your account works on both
        our website and our Android app, so one request covers both.
      </p>

      <h2>1. Delete from your dashboard (website or app)</h2>
      <ul>
        <li>
          <a href="/login">Log in</a> to your EventOrbit Nova account on the website or in the Android app.
        </li>
        <li>Open your dashboard and go to <strong>Settings</strong>.</li>
        <li>Scroll to <strong>Delete account</strong> and tap <strong>Request account deletion</strong>.</li>
        <li>Optionally tell us the reason, then confirm.</li>
      </ul>
      <p>
        This option is available in the dashboard of every account type: Customer, Venue Owner, Vendor, Worker and
        Organization. Your request is sent to our team, who review and process it; your account is not deleted at the
        same moment you submit the request. While a request is pending, you can cancel it from the same place.
      </p>

      <h2>2. If you cannot log in</h2>
      <p>
        Email us at {LEGAL.supportEmail} from the email address registered on your account, with the subject
        "Account deletion request". We may ask you to verify your identity before we proceed.
      </p>

      <h2>3. What happens to your data</h2>
      <ul>
        <li>We delete or anonymise your personal data, including verification documents, once they are no longer needed.</li>
        <li>Some information may be kept where the law requires it, or where it is needed for pending payments, disputes, refunds or fraud prevention.</li>
        <li>Uninstalling the app does not delete your account or data. You must submit a deletion request.</li>
        <li>
          Deleting your account does not cancel a subscription bought through Google Play. Cancel it first in Google
          Play Store &gt; Profile &gt; Payments &amp; subscriptions &gt; Subscriptions.
        </li>
      </ul>
      <p>
        For full details, see our <Link to="/privacy">Privacy Policy</Link> (Section 8, Data Retention and Account
        Deletion).
      </p>

      <h2>4. Contact</h2>
      <p>
        Platform: EventOrbit Nova
        <br />
        Website: {LEGAL.website}
        <br />
        Grievance Officer: {LEGAL.grievanceOfficer}
        <br />
        Email: {LEGAL.supportEmail}
        <br />
        Address: {LEGAL.address}
      </p>
    </LegalPage>
  ),
});
