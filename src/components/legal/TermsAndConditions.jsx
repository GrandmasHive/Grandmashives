import React from 'react';
import { Link } from 'react-router-dom';
import LegalPage, { ContactBlock } from './LegalPage';
import { COMPANY } from './company';
import { ROUTES } from '../../routes';

export default function TermsAndConditions() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>
        These terms apply to your use of {COMPANY.website} and to services you buy from{' '}
        {COMPANY.legalName} ("{COMPANY.brandName}", "we", "us"). By using the site or paying us, you
        agree to them. If a signed proposal or agreement with us says something different, that
        document applies.
      </p>

      <h2>Our services</h2>
      <p>
        {COMPANY.brandName} is a marketing and digital design agency. We provide strategy, website
        design and development, website care plans, SEO, content, social media, advertising, design,
        video, podcasts, marketing automation and reporting for businesses. We do not sell physical
        goods, so nothing is shipped.
      </p>

      <h2>Quotes, prices and invoices</h2>
      <ul>
        <li>The scope, price and timeline for each engagement are set out in a written proposal, quote or invoice before work starts.</li>
        <li>Prices are in Indian rupees or US dollars as stated on the quote. Applicable taxes are added where they apply.</li>
        <li>Project fees may be billed in advance or in stages. Monthly and annual plans are billed in advance for each period.</li>
        <li>Advertising budgets, software licences and other third-party costs are paid by the client unless the quote says otherwise.</li>
      </ul>

      <h2>Payment</h2>
      <p>
        You can pay by bank transfer or online through our payment partner, Razorpay, using the
        methods shown at checkout. Payment is due by the date on the invoice. We may pause work while
        an invoice is overdue.
      </p>

      <h2>Delivery</h2>
      <p>
        Services are delivered digitally: by email, shared files, or on your website and accounts.
        We start work after we receive the first payment and the access and materials we need from
        you. Timelines depend on you sending feedback and approvals on time.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Give us accurate information and the access we need to do the work.</li>
        <li>Make sure the content, logos and materials you give us are yours to use.</li>
        <li>Review and approve work within the time agreed.</li>
      </ul>

      <h2>Ownership of work</h2>
      <p>
        Once you have paid in full, you own the final deliverables made for you. We keep the right to
        show the work in our portfolio unless you ask us not to. Our own tools, templates and know-how
        stay ours.
      </p>

      <h2>Cancellations and refunds</h2>
      <p>
        Cancellations and refunds are covered by our{' '}
        <Link to={ROUTES.REFUNDS}>Refund and Cancellation Policy</Link>.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We do our work with care, but we cannot promise specific results such as search rankings,
        leads or sales. To the extent the law allows, our total liability for any claim is limited to
        the fees you paid us for the service concerned in the three months before the claim.
      </p>

      <h2>Use of this website</h2>
      <p>
        The content on this site is for general information. You may not copy it for commercial use
        without our permission, or use the site in any way that harms it or other users.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts in Ahmedabad, Gujarat have jurisdiction
        over any dispute.
      </p>

      <h2>Contact</h2>
      <ContactBlock />
    </LegalPage>
  );
}
