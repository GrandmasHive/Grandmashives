import React from 'react';
import LegalPage, { ContactBlock } from './LegalPage';
import { COMPANY } from './company';

export default function RefundPolicy() {
  return (
    <LegalPage title="Refund and Cancellation Policy">
      <p>
        This policy explains how you can cancel a service bought from {COMPANY.legalName} and when
        you can get a refund. {COMPANY.brandName} sells digital services only, so there are no
        physical goods to return or ship.
      </p>

      <h2>Cancelling before work starts</h2>
      <p>
        If you cancel in writing before we have started work, we refund the full amount you paid.
      </p>

      <h2>Cancelling a project in progress</h2>
      <p>
        If you cancel a project after work has started, we charge for the work completed up to the
        date we receive your cancellation and refund the rest of any advance you paid. We share a
        short summary of the work done with the refund.
      </p>

      <h2>Monthly and annual plans</h2>
      <ul>
        <li>You can cancel a monthly retainer or care plan with 30 days' written notice.</li>
        <li>For annual plans paid in advance, we refund the full months left after the 30-day notice period ends.</li>
        <li>Unused hours in a plan do not carry over and are not refunded.</li>
      </ul>

      <h2>Work already delivered</h2>
      <p>
        We do not refund work that has been delivered and approved, or fees paid on your behalf to
        third parties such as ad platforms, domain registrars or software vendors.
      </p>

      <h2>If something goes wrong</h2>
      <p>
        If you are not happy with a deliverable, tell us within 7 days of receiving it and we will
        revise it within the agreed scope. If you are charged twice or charged the wrong amount, we
        refund the extra amount in full.
      </p>

      <h2>How refunds are paid</h2>
      <p>
        Approved refunds are processed within 7 working days of approval and go back to the original
        payment method. Depending on your bank or card issuer, the money can take a further 5 to 7
        working days to appear in your account.
      </p>

      <h2>How to cancel or ask for a refund</h2>
      <p>
        Email us from the address you used to buy, with your invoice number and the reason. We reply
        within 2 working days.
      </p>
      <ContactBlock />
    </LegalPage>
  );
}
