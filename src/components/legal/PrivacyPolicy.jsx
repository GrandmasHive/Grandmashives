import React from 'react';
import LegalPage, { ContactBlock } from './LegalPage';
import { COMPANY } from './company';

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how {COMPANY.legalName} ("{COMPANY.brandName}", "we", "us") collects,
        uses and protects personal information when you visit {COMPANY.website}, contact us, or buy
        our services. We follow the Digital Personal Data Protection Act, 2023 and other laws that
        apply in India.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Details you give us through our contact form or by email: your name, work email, phone number, company and message.</li>
        <li>Billing details needed to invoice you: company name, billing address and tax registration numbers.</li>
        <li>Basic technical data when you browse our site, such as your browser type, pages visited and approximate location, collected through cookies and analytics tools.</li>
      </ul>

      <h2>Payments</h2>
      <p>
        Online payments are processed by our payment partner, Razorpay Software Private Limited.
        Card, UPI and bank details are entered on Razorpay's secure pages and are handled under
        Razorpay's own privacy policy. We do not see or store your full card number, CVV or banking
        passwords. We receive only a confirmation of the payment, the amount and a reference number.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and send proposals you ask for.</li>
        <li>To deliver the services you buy, and to invoice and collect payment for them.</li>
        <li>To meet our legal, tax and accounting obligations.</li>
        <li>To improve our website and understand which pages are useful.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with service providers who help us run our business, such as our
        payment partner, email and hosting providers, and our accountants, and only as far as they
        need it to do that work. We may also share information when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details for as long as we are in touch with you, and billing records for as
        long as Indian tax and accounting law requires, usually eight years.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us to see, correct or delete the personal information we hold about you, or to
        stop sending you emails. Write to us at the address below and we will reply within 30 days.
      </p>

      <h2>Cookies</h2>
      <p>
        Our site uses cookies for analytics and to remember basic preferences. You can block or delete
        cookies in your browser settings. The site will still work.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy. The date at the top shows when it last changed.</p>

      <h2>Contact and grievances</h2>
      <p>For privacy questions or complaints, contact:</p>
      <ContactBlock />
    </LegalPage>
  );
}
