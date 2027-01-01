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

  // Handle background opacity on scroll and scroll-spy active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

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

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 120; // offset for nav height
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
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="navbar-container">
        <a
          href="/"
          className="navbar-logo"
          onClick={(e) => handleSectionLinkClick(e, 'home', setActiveSection)}
        >
          <span className="logo-icon text-gradient" style={{ fontSize: '2.2rem', fontWeight: '800', lineHeight: 1 }}>SB</span>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {NAV_LINKS.map((link) => (
            <li key={link.name} className="nav-item">
              <a
                href={link.path}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => handleSectionLinkClick(e, link.id, setActiveSection)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)}>
        <div className="mobile-menu-drawer glass" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <span className="logo-text">Navigation</span>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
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
    </nav>
  );
}
