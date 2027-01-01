import React from 'react';
import {
  Code2,
  BarChart2,
  Brain,
  Cpu,
  Database,
  Wrench,
} from 'lucide-react';
import { useReveal } from '../utils/useReveal';
import './Skills.css';

export default function Skills() {
  const [sectionRef, isVisible] = useReveal();

  const skillCategories = [
    {
      title: 'Programming Languages',
      accent: 'teal',
      icon: <Code2 size={20} aria-hidden="true" />,
      skills: ['Python', 'R Language', 'C++ / Object Oriented'],
    },
    {
      title: 'Data Analytics',
      accent: 'sky',
      icon: <BarChart2 size={20} aria-hidden="true" />,
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'],
    },
    {
      title: 'Machine Learning',
      accent: 'teal',
      icon: <Brain size={20} aria-hidden="true" />,
      skills: ['Scikit-Learn', 'Feature Engineering', 'Model Tuning & Metrics'],
    },
    {
      title: 'Deep Learning',
      accent: 'sky',
      icon: <Cpu size={20} aria-hidden="true" />,
      skills: ['TensorFlow'],
    },
    {
      title: 'Databases',
      accent: 'teal',
      icon: <Database size={20} aria-hidden="true" />,
      skills: ['SQL', 'PostgreSQL', 'MySQL'],
    },
    {
      title: 'Development Tools',
      accent: 'sky',
      icon: <Wrench size={20} aria-hidden="true" />,
      skills: ['Git & GitHub', 'Jupyter', 'Google Colab'],
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <span className="section-eyebrow">Capabilities</span>
        <h2 className="section-title">Skills &amp; Expertise</h2>
        <p className="section-subtitle">
          A breakdown of my technical stack across data manipulation languages, ML modelling, and analytics visualization dashboards.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className={`skills-category surface-card accent-${category.accent}`}>
            <div className="category-header">
              <div className="category-icon-wrapper">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
            </div>

            <ul className="skill-tags-list">
              {category.skills.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
