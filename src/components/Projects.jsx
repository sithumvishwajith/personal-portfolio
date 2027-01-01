import React, { useState } from 'react';
import { ExternalLink, Brain, Database, LineChart, Activity, FolderOpen } from 'lucide-react';
import { Github } from './BrandIcons';
import { useReveal } from '../utils/useReveal';
import './Projects.css';

export default function Projects() {
  const [sectionRef, isVisible] = useReveal();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Data Analytics', 'Machine Learning', 'Deep Learning & NLP', 'Generative AI'];

  const projects = [
    {
      id: 1,
      title: 'Predictive Churn Model',
      category: 'Machine Learning',
      description: 'A binary classification system using XGBoost and Random Forests to identify high-risk subscriber accounts, boasting a 91% F1-score with built-in feature importance visualizations.',
      tags: ['Python', 'Scikit-Learn', 'XGBoost', 'Streamlit'],
      tone: 'teal',
      icon: <Brain size={34} className="project-card-icon" aria-hidden="true" />,
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 2,
      title: 'ResNet50 Image Classifier',
      category: 'Machine Learning',
      description: 'A multi-class convolutional neural network (CNN) trained with transfer learning (ResNet50) on 50k images to classify target domains with fine-tuned hyperparameters.',
      tags: ['TensorFlow', 'Keras', 'Python', 'Jupyter'],
      tone: 'sky',
      icon: <Activity size={34} className="project-card-icon" aria-hidden="true" />,
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 3,
      title: 'Retail BI ETL Pipeline',
      category: 'Data Engineering',
      description: 'An end-to-end ELT data pipeline extracting retail transaction files, transforming structural tables using Python, loading into PostgreSQL, and displaying business health metrics on Tableau.',
      tags: ['SQL', 'PostgreSQL', 'Python', 'Tableau'],
      tone: 'teal',
      icon: <Database size={34} className="project-card-icon" aria-hidden="true" />,
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 4,
      title: 'Social NLP Sentiment Engine',
      category: 'Data Analytics',
      description: 'A text analysis engine scraping social feeds, tokenizing, and running Transformer-based sentiment predictions to forecast market trend indicators.',
      tags: ['PyTorch', 'HuggingFace', 'Seaborn', 'Pandas'],
      tone: 'sky',
      icon: <LineChart size={34} className="project-card-icon" aria-hidden="true" />,
      github: 'https://github.com',
      live: 'https://example.com',
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="section-band">
      <section
        id="projects"
        ref={sectionRef}
        className={`section reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Featured data science, machine learning, and analytics builds demonstrating end-to-end problem solving.
          </p>
        </div>

        {/* Category Filters */}
        <div className="filter-container" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              aria-pressed={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="projects-grid grid grid-2">
            {filteredProjects.map((project) => (
              <article key={project.id} className={`project-card surface-card tone-${project.tone}`}>
                <div className="project-image-wrapper">
                  <div className="grid-overlay-decor" aria-hidden="true" />
                  <div className="project-icon-center">{project.icon}</div>
                </div>

                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${project.title} GitHub Repository`}
                    >
                      <Github size={16} aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="projects-empty surface-card">
            <FolderOpen size={28} className="projects-empty-icon" aria-hidden="true" />
            <p className="projects-empty-text">
              No projects listed under <span>{activeFilter}</span> yet.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setActiveFilter('All')}
            >
              Show All Projects
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
