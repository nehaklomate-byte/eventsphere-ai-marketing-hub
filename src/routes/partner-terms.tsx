import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/partner-terms")({
  head: () => ({
    meta: [
      { title: "Partner Terms — EventOrbit Nova" },
      { name: "description", content: "Key terms for Vendors, Workers and Venue Owners partnering with EventOrbit Nova." },
      { property: "og:title", content: "Partner Terms — EventOrbit Nova" },
      { property: "og:url", content: "/partner-terms" },
    ],
    links: [{ rel: "canonical", href: "/partner-terms" }],
  }),
  component: () => (
    <LegalPage title="Partner Terms (Venue Owners, Vendors & Workers)">
      <p>
        These Partner Terms apply when you submit your profile for verification as a Venue Owner, Vendor or Worker on
        EventOrbit Nova. You must accept them in the app before submitting, and they apply together with the general{" "}
        <Link to="/terms">Terms &amp; Conditions</Link>, <Link to="/privacy">Privacy Policy</Link> and{" "}
        <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>.
      </p>

      <h2>1. Independent Provider</h2>
      <p>
        You are an independent service provider. You are not an employee, agent or partner of EventOrbit Nova, which is
        only a platform. You are solely responsible for your service, its quality, safety, pricing, taxes, permits and
        legal compliance.
      </p>

      <h2>2. Accurate Profile and Verification</h2>
      <p>
        Give true and complete information and documents, and keep them current. We may reject, suspend or withdraw
        verified status if information is false, outdated or incomplete. Verification means we reviewed your documents;
        it is not an endorsement of your service.
      </p>

      <h2>3. Clear Terms for Customers</h2>
      <p>
        Before a customer pays, you must make your price, what is included, advance amount and your cancellation,
        rescheduling and refund terms clear on your listing, in your price confirmation or in chat. Terms you did not
        disclose cannot be used against a customer.
      </p>

      <h2>4. Honouring Bookings</h2>
      <p>
        When you accept a booking or job, you agree to deliver it as agreed. If you must cancel, tell the customer or
        hirer immediately through chat and Support and give a reason. If a customer has paid and you cancel, do not turn
        up or do not deliver, the customer is entitled to a full refund as set out in the Refund &amp; Cancellation
        Policy, and the cost may be recovered from you.
      </p>

      <h2>5. Commission, Payouts and Fees</h2>
      <p>
        EventOrbit Nova charges a commission on completed bookings and tasks. The rate is set by EventOrbit Nova, and the
        commission amount is shown on your receipts. After a customer pays, EventOrbit Nova holds your share and
        transfers it, less commission, to your registered UPI or bank details, and shows the payout reference in your
        Earnings screen. Payouts may be held or adjusted while a complaint, dispute or refund on that booking is being
        reviewed. Commission rates are set separately for venue, vendor and worker bookings. You can buy a marketplace
        subscription (which keeps your profile visible to customers while it runs) and a public profile activation.
        These can be bought on the EventOrbit Nova website ({LEGAL.website}) through Razorpay, or in the Android app
        through Google Play billing. Subscriptions bought in the app renew automatically until you cancel them in Google
        Play. Your status and expiry date are shown on both the website and the app. Prices are shown before you pay,
        and refunds are described in the Refund &amp; Cancellation Policy.
      </p>

      <h2>6. No Circumvention</h2>
      <p>
        Do not ask a customer you met on the Platform to pay you outside the Platform for the same booking in order to
        avoid commission.
      </p>

      <h2>7. Service Standards and Conduct</h2>
      <p>Be punctual, professional and honest. Follow the conduct rules in the Terms &amp; Conditions.</p>

      <h2>8. Use of Your Data</h2>
      <p>
        You allow us to show your public profile, photos, ratings, reviews and portfolio on the Platform so the
        marketplace can work, as described in the Privacy Policy.
      </p>

      <h2>9. Suspension and Termination</h2>
      <p>
        We may suspend or end your partner status for verification lapses, fraud, repeated complaints, repeated
        cancellations or breach of these Terms, with notice and a reason wherever practicable. You can ask Support to
        review a decision.
      </p>

      <h2>10. Your Responsibility for Claims</h2>
      <p>
        You are responsible for claims that arise from your own service, for example food safety, decoration or
        installation work, or work you perform. You agree to cover EventOrbit Nova for losses it suffers because of your
        own wrongdoing or failure to deliver.
      </p>
    </LegalPage>
  ),
});
