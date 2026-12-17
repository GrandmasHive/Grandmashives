import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../routes';
import { COMPANY } from './company';
import './legal.css';

export default function LegalPage({ title, children }) {
  useEffect(() => {
    document.title = `${title} | ${COMPANY.brandName}`;
  }, [title]);

  return (
    <main className="legal-page">
      <div className="legal-inner">
        <p className="legal-kicker">{COMPANY.legalName}</p>
        <h1 className="legal-title">{title}</h1>
        <p className="legal-updated">Last updated: {COMPANY.lastUpdated}</p>
        <div className="legal-body">{children}</div>
        <nav className="legal-nav" aria-label="Policies">
          <Link to={ROUTES.PRIVACY}>Privacy Policy</Link>
          <Link to={ROUTES.TERMS}>Terms and Conditions</Link>
          <Link to={ROUTES.REFUNDS}>Refund and Cancellation Policy</Link>
          <Link to={ROUTES.CONTACT}>Contact us</Link>
        </nav>
      </div>
    </main>
  );
}

export function ContactBlock() {
  return (
    <address className="legal-contact">
      <strong>{COMPANY.legalName}</strong> (LLPIN {COMPANY.llpin})
      <br />
      Registered office: {COMPANY.registeredOffice}
      <br />
      Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
    </address>
  );
}
