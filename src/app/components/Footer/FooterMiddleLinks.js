import React from "react";
import "./FooterMiddleLinks.css";

const LinkGroup = ({ title, links }) => (
  <div className="link-group-wrapper">
    <h3 className={`link-title ${!title ? "muse-title" : "uppercase"}`}>
      {title || "mettà muse"}
    </h3>
    <ul className="link-list">
      {links.map((link, index) => (
        <li key={index}>
          <a href={link.url} className="link-item-text">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const FooterMiddleLinks = ({ museLinksData, quickLinksData }) => (
  <div className="links-grid section-padding section-divider">
    <LinkGroup title="" links={museLinksData} />
    <LinkGroup title="QUICK LINKS" links={quickLinksData} />

    <div className="follow-accepts-col">
      <div className="follow-us-section">
        <h3 className="section-title follow-title">FOLLOW US</h3>
        <div className="social-icons-list">
          <a href="#" aria-label="Instagram">
            <div className="social-icon">IG</div>
          </a>
          <a href="#" aria-label="LinkedIn">
            <div className="social-icon">LI</div>
          </a>
        </div>
      </div>

      <div className="accepts-section">
        <h3 className="section-title accepts-title">METTÀ MUSE ACCEPTS</h3>
        <div className="payment-icons-list">
          <span className="payment-tag tag-visa">VISA</span>
          <span className="payment-tag tag-mc">MC</span>
          <span className="payment-tag tag-amex">AMEX</span>
          <span className="payment-tag tag-paypal">Paypal</span>
          <span className="payment-tag tag-applepay">ApplePay</span>
        </div>
      </div>
    </div>
  </div>
);

export default FooterMiddleLinks;
