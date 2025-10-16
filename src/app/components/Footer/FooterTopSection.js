import React from "react";
import "./FooterTopSection.css";

const FooterTopSection = () => (
  <div className="subscription-grid section-divider">
    <div>
      <h3 className="section-title">BE THE FIRST TO KNOW</h3>
      <p className="info-text mb-1rem">
        Sign up for updates from mettà muse.
      </p>
      <form className="subscribe-form">
        <input
          type="email"
          placeholder="Enter your e-mail..."
          className="subscribe-input"
        />
        <button type="submit" className="subscribe-btn">
          SUBSCRIBE
        </button>
      </form>
    </div>

    <div className="contact-currency-wrapper">
      <div>
        <h3 className="section-title contact-title">CONTACT US</h3>
        <p className="info-text">+44 221 123 4567</p>
        <p className="info-text info-text-link">
          <a href="mailto:customercare@mettamuse.com">
            customercare@mettamuse.com
          </a>
        </p>
      </div>

      <div className="currency-box">
        <h3 className="section-title currency-title">CURRENCY</h3>
        <div className="currency-text-group">
          <span className="currency-main">🇺🇸 USD</span>
          <span className="currency-note">
            Transactions will be completed in USD and a currency reference is
            available on request.
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default FooterTopSection;
