import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — EventOrbit Nova" },
      { name: "description", content: "How EventOrbit Nova collects, uses, and protects your information." },
      { property: "og:title", content: "Privacy Policy — EventOrbit Nova" },
      { property: "og:description", content: "Our privacy commitments." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <LegalPage title="Privacy Policy">
      <p>
        EventOrbit Nova ("EventOrbit Nova", "we", "us" or "our") is an online platform, available as a website and an
        Android app (together, the "Platform"), that helps customers find and contact event venues, vendors and
        workers, and supports enquiries, bookings, work assignments, messaging and payments between them. EventOrbit
        Nova is currently operated by its founder(s), {LEGAL.founderNames}, and is not yet a registered company. Your
        account works on both our website and our Android app and uses the same data on both. This Privacy Policy
        explains what personal data we collect, why, who sees it, how long we keep it and the rights you have, in line
        with the Digital Personal Data Protection Act, 2023 and other applicable Indian law.
      </p>

      <h2>1. Our Commitments to You</h2>
      <ul>
        <li>We do not sell your personal data and do not share it with anyone for advertising.</li>
        <li>We use your data only for the purposes listed in this Policy.</li>
        <li>Your verification documents are used only to verify your account, prevent fraud and meet legal duties. They are never shown publicly.</li>
        <li>We never ask you for your card number, CVV, UPI PIN, password or OTP. Do not share them with anyone claiming to be from EventOrbit Nova.</li>
        <li>We do not track your location in the background. Location is used only when you use a feature that needs it and have allowed it.</li>
        <li>The Android app contains no advertising SDKs.</li>
      </ul>

      <h2>2. Information We Collect</h2>
      <p>
        <strong>Account and sign-in data:</strong> name, username (optional), email address, mobile number, alternate
        mobile number (optional), state and city, date of birth and gender (optional), password (handled by our
        authentication provider), selected role, account identifiers and verification status. You can sign in with
        email and password or with Google. If you turn on extra security, we also process your phone number for SMS
        verification and your authenticator-app (TOTP) enrolment.
      </p>
      <p>
        <strong>Profile and marketplace data:</strong> profile photo, city or service area, business or venue details,
        services, categories, capacity, prices, packages, availability, skills, experience, portfolio photos and
        videos, team or agency details, public listing information, ratings and reviews you give or receive, and your
        wishlist.
      </p>
      <p>
        <strong>Settings and history:</strong> your privacy settings (who can see your number, email and profile),
        notification preferences for push, email and SMS, and a history of changes made to your profile.
      </p>
      <p>
        <strong>Verification data:</strong> if you are a venue owner, vendor or worker, you may be asked for an ID type
        (Aadhaar, PAN, driving licence or passport), ID number and a photo or PDF of the ID, a verification selfie,
        owner identity proof, ownership or authorisation papers for a venue, business documents such as a GST
        certificate or registration, certificates and experience documents, and PAN or GST numbers for your profile.
        Upload only what is requested.
      </p>
      <p>
        <strong>Payout details:</strong> to pay a provider's earnings we use the UPI ID or bank details registered with
        us for payouts.
      </p>
      <p>
        <strong>Event, booking and work data:</strong> event type, dates, expected guests, budget, venue name and
        address, requirements and notes you enter, the contact person, phone and email you give for a booking, events
        you create in your event planner, enquiries and booking records, job posts and applications, assignments,
        check-in and check-out photos and times, and attendance and status history.
      </p>
      <p>
        <strong>Messages, support and files:</strong> chat messages, support tickets and complaints, and attachments you
        choose to send (photos, PDFs, videos).
      </p>
      <p>
        <strong>Payment data:</strong> amount, currency, order and payment identifiers, payment status, receipts, refund
        requests and refund references, including records of subscription and profile-activation payments. Payments on
        the EventOrbit Nova website ({LEGAL.website}) and booking payments in the app are made through Razorpay. Card
        numbers, CVV, UPI PIN and OTPs are entered only in Razorpay's secure checkout and are not stored by the app.
        Subscriptions and profile activation bought inside the Android app are paid through Google Play billing; Google
        handles the payment, and we receive only the order ID, product, plan, purchase status, renewal and expiry dates
        and a purchase token so that we can activate your plan. We do not receive your card or UPI details from Google.
      </p>
      <p>
        <strong>Location data:</strong> with your permission, the app can use approximate or precise location (a) to
        attach a location to a worker's or vendor's job check-in or check-out, which is saved with that job record, (b)
        to calculate distance for "Near me" results in the marketplace (this is done on your device and your current
        position is not saved for it), and (c) to let a venue, vendor or worker save a map pin for their listing, which
        is saved with the listing. Location permission is optional and the rest of the app works without it.
      </p>
      <p>
        <strong>Device and technical data:</strong> device model, manufacturer and a push-notification token (through
        Firebase Cloud Messaging) so we can deliver alerts, plus network and service logs created by our hosting and
        backend providers.
      </p>

      <h2>3. Permissions Used by the Android App</h2>
      <ul>
        <li><strong>Internet and network state:</strong> to connect to account, marketplace, storage, messaging and payment services.</li>
        <li><strong>Camera:</strong> to take profile, portfolio, verification and job check-in or check-out photos when you choose those features. You can also pick existing files with the system picker.</li>
        <li><strong>Location (coarse and fine):</strong> for the purposes in Section 2.</li>
        <li><strong>Notifications:</strong> to send booking, message, job, payment and account alerts.</li>
      </ul>
      <p>
        You can change any permission in Android Settings at any time. Turning one off only affects the feature that
        needs it.
      </p>

      <h2>4. How We Use Your Information</h2>
      <p>
        To create and secure accounts and verify identity; provide role-based workspaces; show profiles and listings;
        review verification submissions; let customers send enquiries and booking requests; coordinate jobs and event
        services; enable messaging and support; process payments, refunds and provider payouts; send service, security,
        transaction and platform-announcement notifications by push, email or SMS according to your notification
        preferences; detect and prevent fraud and misuse; resolve disputes; comply with legal duties; and maintain and
        improve the Platform.
      </p>

      <h2>5. Consent and Legal Basis</h2>
      <p>
        We process your personal data with your consent or for another lawful purpose recognised under the Digital
        Personal Data Protection Act, 2023, such as providing a service you asked for or meeting a legal obligation.
        You can withdraw consent at any time (Section 10); this may mean some features, such as verified status, can no
        longer be provided.
      </p>

      <h2>6. Who We Share Information With</h2>
      <ul>
        <li><strong>Other users in your booking:</strong> the venue, vendor, worker or customer connected to a specific enquiry, booking, job or assignment can see the details needed for it. A venue owner who arranges vendors or workers for your booking may forward your event brief (the service you asked for, your notes and reference files) to them.</li>
        <li><strong>Public profiles:</strong> information you place in a public profile or listing, including ratings and reviews, is visible to other users and visitors.</li>
        <li><strong>Administrators:</strong> authorised EventOrbit Nova administrators can access account, listing, verification, booking, payment, support and safety information to run the Platform. They handle complaints, disputes, refunds, payouts and safety reports, and may review the related messages and records for that purpose.</li>
        <li><strong>Service providers:</strong> Supabase (authentication, database, file storage and backend functions), Google (Google sign-in, Firebase Cloud Messaging and Google Play billing for in-app subscriptions and profile activation), Razorpay (payments; its checkout is built into the app and may collect device and transaction information under its own privacy policy), and an image service that generates the QR code for a provider's public profile link (it receives only that public link). They process data under their own terms and privacy policies.</li>
        <li><strong>Legal and safety:</strong> where required by law, court order or a lawful request from a regulator or government authority, or where necessary to protect users or the public.</li>
      </ul>

      <h2>7. Messages and Attachments</h2>
      <p>
        Messages and booking information are meant for the people taking part and authorised administrators. Files sent
        in chat, support tickets and booking or job forms are stored in a shared storage area and opened through a web
        link; anyone who has the exact link may be able to open the file. Do not send Aadhaar, PAN, bank statements,
        card details or other highly sensitive documents through chat or support. Use the verification upload screens
        for identity documents.
      </p>

      <h2>8. Data Retention and Account Deletion</h2>
      <p>
        We keep personal data while your account is active and for as long as needed to provide the Platform, keep
        transaction records, complete verification, resolve disputes, prevent fraud and meet legal, tax and accounting
        duties. Verification documents are kept only as long as needed for those purposes, then deleted or anonymised.
      </p>
      <p>
        <strong>To delete your account:</strong> in the app go to Account → Settings → Delete account and submit a
        request (you can cancel a pending request from the same place). You can also ask without opening the app at:{" "}
        {LEGAL.accountDeletionUrl}. Some information may be kept where the law requires it or where it is needed for
        pending payments, disputes or fraud prevention. Uninstalling the app does not delete your account or data.
      </p>

      <h2>9. Security</h2>
      <p>
        The app connects to our backend over HTTPS and uses authenticated sessions. Access to records is limited by
        login and role-based access rules, and sign-in tokens are kept in encrypted storage on your device where the
        device supports it. We use reasonable safeguards for the kind of data we handle, but no system is completely
        secure. If a personal-data breach affects you, we will tell you and the relevant authority as the law requires.
      </p>

      <h2>10. Your Rights and Choices</h2>
      <p>
        Subject to applicable law, you may access your personal data, correct inaccurate or incomplete data, request
        erasure, withdraw consent, nominate another person to exercise your rights if you die or become unable to act,
        and raise a grievance. You can update your profile and notification preferences in the app and manage
        permissions in your device settings. To make a request, contact us using Section 13. We may need to verify your
        identity first.
      </p>

      <h2>11. Children</h2>
      <p>
        The Platform is for people aged 18 or above. We do not knowingly collect data from children or let them create
        their own accounts. Events involving minors must be set up and managed by an adult. If you believe a child has
        given us personal data, contact us and we will review it.
      </p>

      <h2>12. Third-Party Services and Links</h2>
      <p>
        The Platform may open third-party services such as Google sign-in, Google Play billing, Razorpay checkout, maps,
        email, phone or browser apps. Their own privacy notices apply, and we are not responsible for their practices.
      </p>

      <h2>13. Contact and Grievance Officer</h2>
      <p>
        Platform: EventOrbit Nova
        <br />
        Website: {LEGAL.website}
        <br />
        Grievance Officer: {LEGAL.grievanceOfficer}
        <br />
        Email: {LEGAL.privacyEmail}
        <br />
        Address: {LEGAL.address}
      </p>
      <p>We acknowledge complaints within 48 hours and aim to resolve them within one month.</p>

      <h2>14. Changes to this Policy</h2>
      <p>
        We may update this Policy when the Platform, our providers or the law change. The updated version will show a
        new effective date and will be available in the app and on our website. Where required, we will give you
        additional notice or ask for your consent.
      </p>
    </LegalPage>
  ),
});
