import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — EventOrbit Nova" },
      { name: "description", content: "The terms that govern using the EventOrbit Nova marketplace." },
      { property: "og:title", content: "Terms & Conditions — EventOrbit Nova" },
      { property: "og:description", content: "Our terms of service." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <LegalPage title="Terms & Conditions">
      <p>
        These Terms &amp; Conditions ("Terms") apply when you use the EventOrbit Nova website or Android app (the
        "Platform"). By creating an account and ticking the acceptance box, or by using the Platform, you agree to
        these Terms, our <Link to="/privacy">Privacy Policy</Link> and our{" "}
        <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>. If you do not agree, please do not use the
        Platform.
      </p>

      <h2>1. Who We Are</h2>
      <p>
        EventOrbit Nova is currently operated by its founder(s), {LEGAL.founderNames}. It is not yet a registered
        company, and nothing in these Terms claims otherwise. Contact details are in Section 15.
      </p>

      <h2>2. We Are Only a Platform</h2>
      <p>
        EventOrbit Nova is an online marketplace platform. We provide the tools for customers, venue owners, vendors and
        workers to find each other, send enquiries and requests, agree prices, chat, make payments and track work.{" "}
        <strong>
          We do not own or run any venue, and we do not provide catering, decoration, photography, staffing,
          entertainment or any other event service.
        </strong>{" "}
        Every service is provided by the independent venue owner, vendor or worker you choose, who is responsible for
        its quality, safety, legality, timing and price. EventOrbit Nova is not their employer, agent or partner, and is
        not a party to the service agreement between you and the provider, except for the payment-handling and review
        roles described in these Terms.
      </p>
      <p>
        Because every provider and role is different, cancellation, rescheduling and refund conditions differ from one
        provider and one role to another. Please read the{" "}
        <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link> before you book.
      </p>

      <h2>3. Roles on the Platform</h2>
      <ul>
        <li><strong>Customer:</strong> searches, plans events, sends enquiries and booking requests, pays and reviews.</li>
        <li><strong>Venue Owner:</strong> lists a venue, confirms bookings and prices, and may hire workers or vendors.</li>
        <li><strong>Vendor:</strong> lists services and packages and accepts or counters requests.</li>
        <li><strong>Worker:</strong> lists skills and accepts or counters jobs, checks in and completes tasks.</li>
        <li><strong>Administrator:</strong> an EventOrbit Nova team member who reviews verification, complaints, refunds and payouts.</li>
      </ul>
      <p>
        The "Verified" badge means that we reviewed the documents the provider submitted. It is not a guarantee of
        quality, availability or outcome.
      </p>

      <h2>4. Eligibility and Accounts</h2>
      <ul>
        <li>You must be 18 or older and able to enter a binding contract under Indian law.</li>
        <li>Give accurate, current information and keep it updated.</li>
        <li>Keep your login details private. You are responsible for activity on your account. Tell us at once if you suspect misuse.</li>
        <li>Venue owners, vendors and workers must accept the <Link to="/partner-terms">Partner Terms</Link> and have their profile verified. Their profile appears in the marketplace only while it is verified and its marketplace subscription is active. We may approve, reject or withdraw verification.</li>
      </ul>

      <h2>5. How Bookings and Requests Work</h2>
      <p>
        <strong>Venue bookings:</strong> a customer sends a booking request. The venue owner may accept it with an
        itemised price and an advance amount, ask for a different date, or decline with a reason. The booking is
        confirmed only when the owner accepts it. The customer then pays the advance and later the balance through the
        Platform.
      </p>
      <p>
        <strong>Vendor and worker requests:</strong> a customer, venue owner or vendor sends the requirement. The
        provider sends a price and may accept, propose a different fee (counter offer) or decline with a reason. The
        assignment is confirmed only when both sides agree on the fee. Payment is made through the Platform after
        acceptance.
      </p>
      <p>
        <strong>Job posts:</strong> venue owners and vendors may post jobs for workers, and verified workers can apply
        from their Job board. Applying or hiring does not create employment with EventOrbit Nova.
      </p>
      <p>Please check dates, prices, items included and the provider's cancellation terms before you confirm.</p>

      <h2>6. Prices and Payments</h2>
      <ul>
        <li>The price, advance and balance for a booking are shown to you before you pay. We do not add hidden charges for customers. If we ever charge a customer fee, it will be shown separately before payment.</li>
        <li>Booking payments are processed by Razorpay. We do not see or store your card number, CVV, UPI PIN or OTP.</li>
        <li>Money paid through the Platform is received by EventOrbit Nova through the payment gateway. We hold the provider's share and transfer it to the provider, after deducting our commission, as set out in the Partner Terms. While a refund request or complaint on a booking is open, we may hold or adjust that payout.</li>
        <li>Commission is charged to providers, at rates set by EventOrbit Nova for venue, vendor and worker bookings. It is not added to what the customer pays for a booking.</li>
        <li>Receipts for your payments are available in the app.</li>
        <li>Do not pay a provider outside the Platform for a booking you made on the Platform. We cannot help with disputes about payments made outside the Platform.</li>
      </ul>

      <h2>7. Cancellation, Rescheduling and Refunds</h2>
      <p>
        These are governed by the <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>, which explains
        what each role can do, what happens to your payment and how to ask for a refund. Cancelling a booking in the
        app does not, by itself, return money; a refund must be requested and approved as described there.
      </p>

      <h2>8. Provider Subscriptions and Profile Activation</h2>
      <p>
        Venue owners, vendors and workers can buy a marketplace subscription (monthly, 6-month or annual, priced by
        role) and a public profile activation. They can be bought in either of two ways:
      </p>
      <ul>
        <li>
          <strong>On the EventOrbit Nova website</strong> ({LEGAL.website}), paid through Razorpay. A website
          subscription is paid once for the period you choose and does not renew automatically. The first website
          subscription is a starter plan that gives 2 months for the monthly price.
        </li>
        <li>
          <strong>In the Android app</strong>, paid through Google Play billing. An app subscription renews
          automatically at the end of each period at the price shown, until you cancel it. You can cancel at any time in
          Google Play (Google Play Store &gt; Profile &gt; Payments &amp; subscriptions &gt; Subscriptions); after
          cancelling, your plan stays active until the end of the period you have already paid for. New providers may
          get a free first month on their first app subscription, as shown in the app before you subscribe; if you do
          not cancel before the free month ends, the paid plan starts automatically.
        </li>
      </ul>
      <p>
        Your profile is visible to customers in the marketplace only while the subscription is active. A public profile
        activation is a separate one-time fee that enables the provider's shareable public booking link and QR code.
        Prices are set by EventOrbit Nova and shown before you pay. Once a payment is completed and verified, your status
        updates automatically on both the website and the app, because both use the same account. The app shows your
        plan, its current status and expiry date, your unique QR code and shareable public profile link, and whether
        your profile is visible in the marketplace. Refunds are described in the Refund &amp; Cancellation Policy.
      </p>

      <h2>9. Rules of Conduct</h2>
      <p>
        You must not: give false or misleading information or documents; impersonate anyone; post unlawful, abusive,
        defamatory, obscene or infringing content; harass or threaten others; upload malware or interfere with the
        Platform; scrape or copy data without permission; use the Platform for anything other than genuine event
        discovery, booking and delivery; submit fake reviews; or take a customer found on the Platform off the Platform
        to avoid commission for the same booking.
      </p>

      <h2>10. Reviews and Content</h2>
      <p>
        Reviews must reflect real experience. We may remove reviews that are fake, abusive or break these Terms. You
        keep ownership of what you upload, and you give us a limited licence to display it on the Platform so that the
        marketplace can work. The EventOrbit Nova name, logo and software belong to the operator.
      </p>

      <h2>11. Our Responsibilities</h2>
      <ul>
        <li>We keep the Platform available with reasonable care, but we cannot promise it will always be uninterrupted or error-free.</li>
        <li>We use your data only as described in the Privacy Policy and do not sell it.</li>
        <li>We review verification submissions, complaints and refund requests fairly, using the records on the Platform.</li>
        <li>We will not use customer payments for any purpose other than processing the booking, refund, payout and our disclosed commission.</li>
        <li>We act on reports of misuse, fraud or unsafe behaviour and may suspend accounts while we investigate.</li>
      </ul>

      <h2>12. Limits of Liability</h2>
      <p>
        EventOrbit Nova is not responsible for the quality, safety, legality or delivery of an event service, or for the
        acts or omissions of providers or customers, because they act independently. To the extent the law allows, our
        liability for any claim relating to a transaction is limited to the amount we received in connection with it,
        except where the law does not allow such a limit, including for our own fraud, wilful misconduct or any right
        you have as a consumer. Nothing in these Terms removes rights that cannot legally be excluded.
      </p>

      <h2>13. Suspension and Termination</h2>
      <p>
        We may suspend or end an account for breaking these Terms, fraud, repeated complaints or legal reasons, and we
        will give notice and a reason wherever practicable. You may stop using the Platform and request account
        deletion at any time (see the <Link to="/privacy">Privacy Policy</Link>). Pending bookings, payments and
        refunds continue to be handled under these Terms.
      </p>

      <h2>14. Complaints and Disputes</h2>
      <p>
        Raise a complaint from the Support screen in the app or write to our Grievance Officer. We acknowledge
        complaints within 48 hours and aim to resolve them within one month. These Terms are governed by the laws of
        India. If a dispute cannot be settled through our grievance process, it may be taken to the courts in{" "}
        {LEGAL.courtsLocation}, without limiting any consumer rights you have to approach a consumer forum or other
        authority available to you.
      </p>

      <h2>15. Changes and Contact</h2>
      <p>
        We may update these Terms. The new version will show a new effective date and will be available in the app and
        on the website. If you keep using the Platform after an update, you accept the updated Terms; where the law
        requires, we will ask for fresh consent.
      </p>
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
