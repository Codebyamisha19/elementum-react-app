import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer__container">
        <div className="footer__top">
          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul className="footer__links">
              {['Home', 'Studio', 'Services', 'Blog'].map(item => (
                <li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Terms & Policies */}
          <div className="footer__col">
            <h4 className="footer__col-title">Terms & Policies</h4>
            <ul className="footer__links">
              {['Privacy Policy', 'Terms & Conditions', 'License', 'Accessibilty'].map(item => (
                <li key={item}><a href="#privacy">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="footer__col">
            <h4 className="footer__col-title">Follow Us</h4>
            <ul className="footer__links">
              {['Instagram', 'LinkedIn', 'YouTube', 'Twitter'].map(item => (
                <li key={item}><a href="#social">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Terms & Policies</h4>
            <address className="footer__address">
              <p>1499a Fluave sle, STE</p>
              <p>20 Chicago, IL 63467</p>
              <a href="tel:+12284461000" className="footer__contact-link">(228.4661)1000</a>
              <a href="mailto:Info@elementum.com" className="footer__contact-link">Info@elementum.com</a>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">©2023 Elementum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
