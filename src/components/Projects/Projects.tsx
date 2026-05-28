import React, { useState } from 'react';
import '../../styles/sections.css';

interface Project {
  id: number;
  num: string;
  title: string;
  desc: string;
  longDesc: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    num: '01',
    title: 'Smart Blind Glasses',
    desc: 'IoT-powered wearable assistive device for the visually impaired using ultrasonic sensors.',
    longDesc:
      'A real-time obstacle detection wearable device for visually impaired individuals. Uses ultrasonic sensors and a microcontroller to detect obstacles and alert users via vibration and audio feedback. Built with Arduino, C++, and integrated with a companion mobile interface. Winner of college-level hackathon.',
    image: '/project1.jpg',
    tech: ['Arduino', 'C++', 'IoT', 'Ultrasonic Sensors', 'Embedded Systems'],
    github: 'https://github.com/ninad-deodhare',
    live: '#',
  },
  {
    id: 2,
    num: '02',
    title: 'Password Strength Checker',
    desc: 'Real-time password strength analyzer with visual feedback built in React.js.',
    longDesc:
      'A beautiful, real-time password strength analyzer that gives instant visual feedback using color-coded strength bars. Built with React.js and pure CSS animations. Features entropy calculation, common password detection, and suggestions for stronger passwords. Responsive design with dark mode.',
    image: '/project2.jpg',
    tech: ['React.js', 'JavaScript', 'CSS3', 'Regex'],
    github: 'https://github.com/ninad-deodhare',
    live: '#',
  },
  {
    id: 3,
    num: '03',
    title: 'Complaint Management Dashboard',
    desc: 'Full-featured admin dashboard for managing and tracking user complaints.',
    longDesc:
      'A full-featured complaint management system with role-based access, real-time status updates, chart visualizations, and ticket assignment. Built with React.js, features CRUD operations, filtering, sorting, and export functionality. Designed for institutions and organizations to streamline complaint resolution.',
    image: '/project3.jpg',
    tech: ['React.js', 'CSS3', 'REST API', 'Chart.js', 'LocalStorage'],
    github: 'https://github.com/ninad-deodhare',
    live: '#',
  },
];

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => (
  <div className="project-modal-overlay" onClick={onClose}>
    <div className="project-modal" onClick={(e) => e.stopPropagation()}>
      <button className="project-modal-close" onClick={onClose}>✕</button>
      <img src={project.image} alt={project.title} className="project-modal-img" />
      <div className="project-modal-body">
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '9px',
          color: 'var(--neon-cyan)',
          letterSpacing: '3px',
          marginBottom: '6px'
        }}>
          PROJECT {project.num} — FEATURED RELEASE
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(14px, 2vw, 22px)',
          fontWeight: 800,
          color: 'var(--text-primary)',
          letterSpacing: '1px',
          marginBottom: '10px'
        }}>
          {project.title}
        </div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(9px, 1.1vw, 12px)',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          marginBottom: '12px'
        }}>
          {project.longDesc}
        </div>
        <div style={{ marginBottom: '14px' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '8px',
            color: 'var(--text-dim)',
            letterSpacing: '2px',
            marginBottom: '6px'
          }}>TECHNOLOGIES USED</div>
          <div className="project-tech-row">
            {project.tech.map((t) => (
              <span key={t} className="tech-badge">{t}</span>
            ))}
          </div>
        </div>
        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noreferrer" className="project-btn github">
            🐙 GitHub Repo
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" className="project-btn live">
            🚀 Live Demo
          </a>
        </div>
      </div>
    </div>
  </div>
);

interface ProjectsProps {
  onBack: () => void;
}

const Projects: React.FC<ProjectsProps> = ({ onBack }) => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <div className="section-screen">
      <div className="section-topbar">
        <div className="section-breadcrumb">
          <span>NN OS</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">Projects</span>
        </div>
        <div className="section-topbar-right">
          <button className="back-btn" onClick={onBack}>← BACK</button>
        </div>
      </div>

      <div className="section-header">
        <div className="section-tag">// CHANNEL 04 — NOW STREAMING</div>
        <div className="section-title">
          <span className="section-title-glow">My Projects</span>
        </div>
      </div>

      <div className="section-content">
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => setSelected(project)}
            >
              <img src={project.image} alt={project.title} className="project-thumb" />
              <div className="project-thumb-overlay" />
              <div className="project-info">
                <div className="project-num">PROJECT {project.num}</div>
                <div className="project-title">{project.title}</div>
                <div className="project-desc">{project.desc}</div>
                <div className="project-tech-row">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="tech-badge">+{project.tech.length - 3}</span>
                  )}
                </div>
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn github"
                    onClick={(e) => e.stopPropagation()}
                  >
                    🐙 GitHub
                  </a>
                  <button
                    className="project-btn live"
                    onClick={(e) => { e.stopPropagation(); setSelected(project); }}
                  >
                    🔍 Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

export default Projects;
