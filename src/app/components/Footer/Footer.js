import React from "react";
import FooterTopSection from "./FooterTopSection";
import FooterMiddleLinks from "./FooterMiddleLinks";
import "./Footer.css";

const Footer = () => {
  const museLinks = [
    { label: "About Us", url: "/about" },
    { label: "Stories", url: "/stories" },
    { label: "Artisans", url: "/artisans" },
    { label: "Boutiques", url: "/boutiques" },
    { label: "Contact Us", url: "/contact" },
    { label: "EU Compliances Docs", url: "/eu-docs" },
  ];

  const quickLinks = [
    { label: "Orders & Shipping", url: "/orders" },
    { label: "Join/Login as a Seller", url: "/seller-login" },
    { label: "Payment & Pricing", url: "/payment" },
    { label: "Return & Refunds", url: "/returns" },
    { label: "FAQs", url: "/faqs" },
    { label: "Privacy Policy", url: "/privacy" },
    { label: "Terms & Conditions", url: "/terms" },
  ];

  return (
    <footer className="footer-container">
      <div className="footer-inner">
        <FooterTopSection />
        <FooterMiddleLinks museLinksData={museLinks} quickLinksData={quickLinks} />
        <div className="copyright-section">
          <p className="copyright-text">
            Copyright © 2023 mettamuse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
