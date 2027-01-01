import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import {
  NAV_LINKS,
  getPathForSection,
  getSectionFromLocation,
  handleSectionLinkClick,
  isAutoScrolling,
  scrollToSection,
} from '../utils/navigation';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(() => getSectionFromLocation());

  // Handle background state on scroll and scroll-spy active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);

      if (isAutoScrolling()) {
        return;
      }

      const isAtBottom =
        window.innerHeight + Math.round(window.scrollY) >=
        document.documentElement.scrollHeight - 2;

      if (isAtBottom) {
        setActiveSection(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      const scrollPosition = window.scrollY + 120;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on Escape key and lock scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Sync activeSection with clean URL path
  useEffect(() => {
    if (!activeSection) return;
    const targetPath = getPathForSection(activeSection);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.replaceState(null, '', targetPath);
    }
  }, [activeSection]);

  // Handle browser back/forward and cross-component section navigation
  useEffect(() => {
    const handlePopState = () => {
      const section = getSectionFromLocation();
      setActiveSection(section);
      scrollToSection(section, 'smooth');
    };

    const handleSectionChange = (event) => {
      if (event.detail) {
        setActiveSection(event.detail);
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('sectionchange', handleSectionChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('sectionchange', handleSectionChange);
    };
  }, []);

  // Handle initial scroll on page load for clean paths (e.g. /about) or legacy hashes (#about)
  useEffect(() => {
    const initialSection = getSectionFromLocation();
    const targetPath = getPathForSection(initialSection);

    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.replaceState(null, '', targetPath);
    }

    if (initialSection !== 'home') {
      const timer = setTimeout(() => {
        scrollToSection(initialSection, 'smooth');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-container" aria-label="Primary navigation">
        <a
          href="/"
          className="navbar-logo"
          aria-label="Sithum Bimsara — Home"
          onClick={(e) => handleSectionLinkClick(e, 'home', setActiveSection)}
        >
          <span className="logo-mark">SB</span>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {NAV_LINKS.map((link) => (
            <li key={link.name} className="nav-item">
              <a
                href={link.path}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                aria-current={activeSection === link.id ? 'page' : undefined}
                onClick={(e) => handleSectionLinkClick(e, link.id, setActiveSection)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
      >
        <div
          id="mobile-nav-drawer"
          className="mobile-menu-drawer"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="drawer-header">
            <span className="logo-mark">SB</span>
            <button
              type="button"
              className="close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={22} />
            </button>
          </div>
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                  onClick={(e) =>
                    handleSectionLinkClick(e, link.id, (section) => {
                      setActiveSection(section);
                      setIsOpen(false);
                    })
                  }
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="drawer-footer">
            <a
              href="/contact"
              className="btn btn-primary w-full"
              onClick={(e) =>
                handleSectionLinkClick(e, 'contact', (section) => {
                  setActiveSection(section);
                  setIsOpen(false);
                })
              }
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
