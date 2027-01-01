import React from 'react';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { Github, Linkedin, Kaggle } from './BrandIcons';
import { handleSectionLinkClick } from '../utils/navigation';
import './Hero.css';

import heroImg from '../assets/profile.png';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        {/* Left Column: Bio & Details */}
        <div className="hero-content">
          {/* Minimal Location Badge */}
          <div className="pills-row">
            <div className="location-pill">
              <MapPin size={13} className="location-icon" aria-hidden="true" />
              <span className="location-text">Elpitiya, Sri Lanka</span>
            </div>
          </div>

          {/* Main Serif Name */}
          <h1 className="hero-title serif-title">
            Sithum Bimsara <br /> Vishwajith
          </h1>

          {/* Electric Teal Role Subtitle */}
          <h2 className="hero-subtitle">
            Data Science Undergraduate &amp; AI/ML Enthusiast
          </h2>

          {/* Description */}
          <p className="hero-description">
            I bridge the gap between complex datasets and actionable insights—building predictive models, running statistical analyses, and engineering data pipelines to solve real-world problems.
          </p>

          {/* Category Badges */}
          <div className="role-badges-row">
            <span className="role-outline-badge">Data Science</span>
            <span className="role-outline-badge">Data Analytics</span>
            <span className="role-outline-badge">Machine Learning</span>
            <span className="role-outline-badge">Deep Learning</span>
          </div>

          {/* Distinct Call-to-action Buttons */}
          <div className="hero-ctas-row">
            <a
              href="/projects"
              className="btn btn-primary cta-btn-primary"
              onClick={(e) => handleSectionLinkClick(e, 'projects')}
            >
              <span>Explore Projects</span>
              <ArrowUpRight size={17} className="cta-arrow-icon" aria-hidden="true" />
            </a>
            <a
              href="/skills"
              className="btn btn-secondary cta-btn-secondary"
              onClick={(e) => handleSectionLinkClick(e, 'skills')}
            >
              Explore Skills
            </a>
            <a
              href="/resume.pdf"
              download="Sithum_Bimsara_CV.pdf"
              className="btn btn-elevated cta-download"
            >
              <Download size={16} className="cta-download-icon" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Column: User Portrait Image */}
        <div className="hero-portrait-container">
          <div className="portrait-frame">
            <div className="portrait-card">
              <img src={heroImg} alt="Sithum Bimsara Vishwajith" className="portrait-image" />
            </div>
          </div>

          {/* Social Platform Links */}
          <div className="social-pills-container profile-socials">
            <a
              href="https://www.linkedin.com/in/sithumbimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/sithumvishwajith"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub profile"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.kaggle.com/sithumbimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Kaggle profile"
            >
              <Kaggle size={15} aria-hidden="true" />
              <span>Kaggle</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
