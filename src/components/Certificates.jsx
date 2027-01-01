import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import './Certificates.css';

export default function Certificates() {
  const [sectionRef, isVisible] = useReveal();

  const certificateItems = [
    {
      id: 1,
      title: 'Python',
      issuer: 'Kaggle',
      date: 'August 2026',
      description: 'Successfully completed the Python course on Kaggle Learn.',
      link: '/Kaggle_Python_Certificate.png',
    },
  ];

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <span className="section-eyebrow">Credentials</span>
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">
          A collection of professional certifications showcasing my continuous learning journey and technical skill development.
        </p>
      </div>

      <div className={`certificates-grid ${certificateItems.length === 1 ? 'single' : ''}`}>
        {certificateItems.map((cert) => (
          <article key={cert.id} className="cert-card surface-card">
            <div className="cert-card-header">
              <div className="cert-icon-wrapper">
                <Award size={22} className="cert-icon" aria-hidden="true" />
              </div>
              <div className="cert-date-badge">
                <Calendar size={13} className="calendar-icon" aria-hidden="true" />
                <span>{cert.date}</span>
              </div>
            </div>

            <div className="cert-body">
              <span className="cert-issuer">{cert.issuer}</span>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-description">{cert.description}</p>
            </div>

            <div className="cert-footer">
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-elevated cert-btn"
              >
                <span>Verify Credential</span>
                <ExternalLink size={14} className="cert-link-icon" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
