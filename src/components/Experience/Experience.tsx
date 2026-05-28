import React from 'react';
import '../../styles/sections.css';

interface TimelineItem {
  year: string;
  title: string;
  body: string;
  tags: string[];
  icon: string;
}

const TIMELINE: TimelineItem[] = [
  {
    year: '2021 — SEASON 1',
    title: 'Learned C Programming',
    body: 'Started the programming journey with C language. Mastered fundamentals like pointers, memory management, data structures, and algorithms. Built logic-building skills through competitive programming.',
    tags: ['C', 'Data Structures', 'Algorithms', 'Problem Solving'],
    icon: '🖥️',
  },
  {
    year: '2022 — SEASON 2',
    title: 'Started Web Development',
    body: 'Dived into web development with HTML, CSS, and JavaScript. Built static websites, learned responsive design, CSS animations, and DOM manipulation. Discovered the creative side of coding.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    icon: '🌐',
  },
  {
    year: '2022 — SEASON 3',
    title: 'Learned Python & C++',
    body: 'Expanded backend and systems knowledge with Python scripting and C++ OOP. Explored automation, data processing, and object-oriented design patterns.',
    tags: ['Python', 'C++', 'OOP', 'Automation'],
    icon: '🐍',
  },
  {
    year: '2023 — SEASON 4',
    title: 'Mastered React.js',
    body: 'Adopted React.js as the primary framework. Built component-based UIs, learned state management, hooks, context API, and React Router. Started building real-world projects.',
    tags: ['React.js', 'Hooks', 'State Management', 'Component Architecture'],
    icon: '⚛️',
  },
  {
    year: '2023 — SEASON 5',
    title: 'Built Projects & Hackathons',
    body: 'Participated in college hackathons and tech fests. Built the Smart Blind Glasses IoT project, Complaint Management Dashboard, and Password Strength Checker. Collaborated in teams.',
    tags: ['React.js', 'IoT', 'Teamwork', 'Hackathon'],
    icon: '🏆',
  },
  {
    year: '2024 — SEASON 6',
    title: 'Advanced Frontend Engineering',
    body: 'Learned advanced React patterns, Framer Motion animations, RESTful APIs, Git/GitHub workflows, and UI/UX best practices. Started contributing to open-source projects.',
    tags: ['Framer Motion', 'REST API', 'GitHub', 'UI/UX'],
    icon: '🚀',
  },
];

interface ExperienceProps {
  onBack: () => void;
}

const Experience: React.FC<ExperienceProps> = ({ onBack }) => {
  return (
    <div className="section-screen">
      <div className="section-topbar">
        <div className="section-breadcrumb">
          <span>NN OS</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">Experience</span>
        </div>
        <div className="section-topbar-right">
          <button className="back-btn" onClick={onBack}>← BACK</button>
        </div>
      </div>

      <div className="section-header">
        <div className="section-tag">// CHANNEL 03 — WATCH HISTORY</div>
        <div className="section-title">
          <span className="section-title-glow">My Journey</span>
        </div>
      </div>

      <div className="section-content">
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-year">{item.icon} &nbsp; {item.year}</div>
                <div className="timeline-title">{item.title}</div>
                <div className="timeline-body">{item.body}</div>
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
