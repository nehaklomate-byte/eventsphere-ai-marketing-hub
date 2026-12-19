import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund & Cancellation Policy — EventOrbit Nova" },
      { name: "description", content: "How cancellations and refunds work on EventOrbit Nova." },
      { property: "og:title", content: "Refund & Cancellation Policy — EventOrbit Nova" },
      { property: "og:description", content: "Our refund and cancellation terms." },
      { property: "og:url", content: "/refund-policy" },
    ],
    links: [{ rel: "canonical", href: "/refund-policy" }],
  }),
  component: () => (
    <LegalPage title="Refund & Cancellation Policy">
      <p>
        EventOrbit Nova is only a platform. The venue, vendor or worker you book is an independent provider who delivers
        the service, so cancellation and refund conditions differ by provider and by role. This policy explains who can
        cancel what, how your payment is protected and how to ask for a refund. It applies together with our{" "}
        <Link to="/terms">Terms &amp; Conditions</Link>.
      </p>

      <h2>1. Our Role</h2>
      <p>
        EventOrbit Nova provides the booking, messaging, payment and review tools. We do not provide the event service.
        Customers pay through the Platform using Razorpay, and EventOrbit Nova reviews refund requests. We hold the
        provider's share and transfer it to the provider after deducting commission; while a refund request or complaint
        on a booking is open, we may hold or adjust that payout.
      </p>

      <h2>2. Cancellation Terms Differ by Provider</h2>
      <p>
        Each provider may set its own cancellation, rescheduling, advance, no-show and refund terms, which should be
        shown on the listing, in the price confirmation or in the booking chat. Read them before you pay. The terms that
        applied when you booked are kept with your booking record. We do not set one fixed refund percentage for all
        venues, vendors and workers.
      </p>

      <h2>3. What Each Role Can Do</h2>
      <h3>Customer (booking a venue, vendor or worker)</h3>
      <ul>
        <li>You can send a booking request and withdraw it before the provider acts on it.</li>
        <li>After a booking is confirmed, you can cancel it or ask to reschedule it from the booking screen, and you should also tell the provider in the booking chat. Cancelling is final and cannot be undone.</li>
        <li>For a venue, a reschedule is a request that the venue owner approves or declines. For a vendor or worker, the new date is recorded on the booking; please confirm it with the provider in chat.</li>
        <li>If you have already paid, cancelling does not by itself return your money. Use "Request refund" as described in Section 6.</li>
      </ul>

      <h3>Venue Owner</h3>
      <ul>
        <li>You can accept a request with an itemised price and advance, ask for a different date, or decline with a reason that the customer will see.</li>
        <li>If you cancel or decline a booking that the customer has already paid for, the customer is entitled to a full refund of the amount paid for that booking (Section 5).</li>
        <li>You must state your cancellation terms clearly before the customer pays.</li>
      </ul>

      <h3>Vendor</h3>
      <ul>
        <li>You can accept a request, propose a different fee (counter offer) or decline with a reason.</li>
        <li>Once you accept, the customer or hirer can rely on that acceptance. If you can no longer deliver, tell them at once through chat and Support. If the customer has paid, they are entitled to a full refund (Section 5).</li>
      </ul>

      <h3>Worker</h3>
      <ul>
        <li>You can accept a job, propose a different fee or decline with a reason, and you can pause and resume a job that is in progress.</li>
        <li>If you cannot attend an accepted job, inform the person who assigned it as early as possible. If they have paid and the work is not done, they are entitled to a refund as in Section 5.</li>
      </ul>

      <h3>Anyone who hires a vendor or worker (customer, venue owner or vendor)</h3>
      <ul>
        <li>A hiring request can be cancelled by the requester while it is still pending or has a counter offer waiting. After the provider accepts, cancellation follows the provider's terms and this policy.</li>
        <li>The provider sends a price. You can accept or decline a counter offer, and the assignment is confirmed at the agreed fee only after you accept.</li>
      </ul>

      <h2>4. When You Are Entitled to a Refund</h2>
      <ul>
        <li><strong>Provider cancels, declines after payment, or does not turn up or deliver:</strong> full refund of the amount you paid for that service, or an alternative arrangement that you accept.</li>
        <li><strong>Platform or payment error</strong> (failed payment where money was debited, duplicate payment, wrong amount charged): full refund of the extra or wrongly charged amount.</li>
        <li><strong>Customer cancels:</strong> the refund follows the provider's cancellation terms that were disclosed before you paid. If the provider had not disclosed any terms, we will decide a fair amount after hearing both sides, taking into account the notice you gave and the work or costs already incurred by the provider.</li>
        <li><strong>Service delivered but not as agreed:</strong> a partial or full refund depending on what was not delivered, after we review the evidence.</li>
        <li><strong>Events beyond anyone's control</strong> (for example natural disaster or government restriction): we will work with both sides to arrange a reschedule or a fair refund, and no one should be penalised for the event itself.</li>
      </ul>

      <h2>5. Provider Cancellation: Your Money Is Protected</h2>
      <p>
        Once an approved refund is due to you, we pay it to you through Razorpay to your original payment method. If the
        provider has to bear the cost, we recover it from the provider under the{" "}
        <Link to="/partner-terms">Partner Terms</Link>; that recovery does not delay your refund. Repeated
        cancellations or no-shows by a provider can lead to a review of its verified status and may lead to suspension.
      </p>

      <h2>6. How to Request a Refund</h2>
      <p>
        Open the booking and tap "Request refund" (available once a payment has been made), or contact Support. Include
        the booking or reference ID, payment ID, provider name, event date, the reason and any evidence. Never send full
        card numbers, CVV, UPI PIN, passwords or OTPs. Please raise service problems as early as possible, ideally within
        48 hours of the scheduled completion time, so that evidence is fresh.
      </p>

      <h2>7. How We Review and Pay Refunds</h2>
      <p>
        A new request shows the status "requested". This is not an approval and does not mean that money has been
        returned. Our team reviews your booking record, the provider's disclosed terms, messages, check-in and check-out
        records, photos and payment status, and may ask both sides for clarification. We aim to give you a decision
        within 7 working days of receiving complete information.
      </p>
      <p>
        You will be notified when the request is approved or rejected, with a reason if it is rejected. An approved
        refund is sent through Razorpay and is marked "processed" with a reference. Any time shown is only an estimate,
        as the actual credit depends on Razorpay, your bank, card issuer or UPI app. Please keep your booking ID,
        payment ID and refund reference.
      </p>

      <h2>8. Subscriptions and Profile Activation (Providers)</h2>
      <p>
        Marketplace subscriptions and public profile activation are digital visibility services for venue owners,
        vendors and workers. They can be bought on the EventOrbit Nova website ({LEGAL.website}) through Razorpay
        checkout, or inside the Android app through Google Play billing. They begin when activated and are not
        refundable once activated, except for duplicate or failed payments, a service we fail to provide, or where the
        law requires otherwise. The price and period are shown before you pay.
      </p>
      <ul>
        <li>
          <strong>Bought on the website:</strong> for a problem with such a payment, contact Support with your payment
          reference; approved refunds are paid through Razorpay.
        </li>
        <li>
          <strong>Bought in the Android app:</strong> payment is handled by Google Play, so refunds also follow Google
          Play's refund policy. You can request a refund from Google Play (play.google.com &gt; Order history &gt;
          Request a refund) or contact Support with your Google Play order ID (it starts with "GPA."). If Google refunds
          the purchase, the plan or activation linked to it ends.
        </li>
        <li>
          <strong>Cancelling an app subscription:</strong> cancel it in Google Play (Google Play Store &gt; Profile &gt;
          Payments &amp; subscriptions &gt; Subscriptions). Cancelling stops future renewals; it does not refund the
          current period, and your plan stays active until that period ends. Uninstalling the app or deleting your
          account does not cancel a Google Play subscription.
        </li>
      </ul>
      <p>The booking "Request refund" option applies to bookings only.</p>

      <h2>9. Platform Fees and Commission</h2>
      <p>
        Commission is charged to providers under the Partner Terms and is not added to what customers pay for a booking.
        If a separate customer fee is ever introduced, it will be shown before you pay, with its own refund conditions.
      </p>

      <h2>10. Disputes and Evidence</h2>
      <p>
        Customers and providers should first try to settle issues directly and in writing. You can also raise a
        complaint from the Support screen. We review platform records such as booking details, messages, timestamps,
        photos and payment status. Please give accurate information and do not submit altered or misleading evidence. We
        may restrict accounts or keep records to investigate fraud, abuse or legal claims. Our review does not replace
        any remedy available to you under law.
      </p>

      <h2>11. Failed, Duplicate Payments and Chargebacks</h2>
      <p>
        If a payment failed but money was debited, or you were charged twice, check the payment status and receipt in
        the app and contact Support with the transaction reference. Do not pay again until the status is clear, unless
        Support or the provider confirms it is needed. You may also contact your bank or card issuer. A chargeback does
        not by itself decide whether the service was cancelled or a refund is due.
      </p>

      <h2>12. Your Statutory Rights</h2>
      <p>
        Nothing in this policy limits rights that cannot legally be excluded, including rights under Indian consumer,
        e-commerce, payment and data-protection laws. If any part conflicts with mandatory law, the law prevails.
      </p>

      <h2>13. Contact</h2>
      <p>
        Platform: EventOrbit Nova
        <br />
        Website: {LEGAL.website}
        <br />
        Support / grievance email: {LEGAL.supportEmail}
        <br />
        Address: {LEGAL.address}
        <br />
        Grievance Officer: {LEGAL.grievanceOfficer}
      </p>
      <p>We acknowledge complaints within 48 hours and aim to resolve them within one month.</p>
    </LegalPage>
  ),
});
