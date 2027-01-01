import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Github, Linkedin, Kaggle } from './BrandIcons';
import { NAV_LINKS, handleSectionLinkClick } from '../utils/navigation';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e) => {
    handleSectionLinkClick(e, 'home');
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Top: Logo & Info */}
        <div className="footer-top">
          <div className="footer-brand">
            <a
              href="/"
              className="footer-logo"
              aria-label="Sithum Bimsara — Back to top"
              onClick={handleScrollTop}
            >
              <span className="logo-mark">SB</span>
            </a>
            <p className="footer-tagline">
              Unlocking insights and building intelligent models through mathematical rigor and analytics.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href="https://github.com/sithumvishwajith"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href="https://www.kaggle.com/sithumbimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Kaggle"
            >
              <Kaggle size={17} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/sithumbimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Middle: Links */}
        <nav className="footer-middle" aria-label="Footer navigation">
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={link.path} onClick={(e) => handleSectionLinkClick(e, link.id)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom: Copyright & Top trigger */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} Sithum Bimsara. All rights reserved.
          </p>

          <a
            href="/"
            className="back-to-top"
            onClick={handleScrollTop}
            aria-label="Back to top"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
