import React, { useEffect, useRef } from 'react';
import '../../styles/sections.css';

interface SkillData {
  icon: string;
  name: string;
  level: number;
  color: string;
}

const SKILLS: SkillData[] = [
  { icon: '⚛️', name: 'React.js',    level: 85, color: '#61dafb' },
  { icon: '📜', name: 'JavaScript', level: 80, color: '#f7df1e' },
  { icon: '🌐', name: 'HTML5',      level: 90, color: '#e34f26' },
  { icon: '🎨', name: 'CSS3',       level: 85, color: '#1572b6' },
  { icon: '🐍', name: 'Python',     level: 70, color: '#3776ab' },
  { icon: '⚙️', name: 'C++',        level: 65, color: '#00599c' },
  { icon: '🐙', name: 'GitHub',     level: 80, color: '#f05032' },
  { icon: '🗄️', name: 'SQL',        level: 60, color: '#4479a1' },
  { icon: '🟩', name: 'Node.js',    level: 55, color: '#339933' },
];

interface SkillCardProps {
  skill: SkillData;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (fillRef.current) {
        fillRef.current.style.width = `${skill.level}%`;
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [skill.level]);

  return (
    <div className="skill-card">
      <div className="skill-icon-wrap">
        <span className="skill-icon">{skill.icon}</span>
      </div>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-level">
        <div className="skill-level-track">
          <div
            ref={fillRef}
            className="skill-level-fill"
            style={{
              width: '0%',
              background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
              boxShadow: `0 0 6px ${skill.color}66`,
              transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />
        </div>
        <div className="skill-level-pct">{skill.level}%</div>
      </div>
    </div>
  );
};

interface SkillsProps {
  onBack: () => void;
}

const CATEGORIES = [
  {
    label: '🌐 Frontend',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    label: '⚙️ Backend & Systems',
    skills: ['Python', 'C++', 'Node.js', 'SQL'],
  },
  {
    label: '🔧 Tools & Platforms',
    skills: ['GitHub'],
  },
];

const Skills: React.FC<SkillsProps> = ({ onBack }) => {
  return (
    <div className="section-screen">
      <div className="section-topbar">
        <div className="section-breadcrumb">
          <span>NN OS</span>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-active">Skills</span>
        </div>
        <div className="section-topbar-right">
          <button className="back-btn" onClick={onBack}>← BACK</button>
        </div>
      </div>

      <div className="section-header">
        <div className="section-tag">// CHANNEL 02 — TECH STACK</div>
        <div className="section-title">
          <span className="section-title-glow">My Skills</span>
        </div>
      </div>

      <div className="section-content">
        {CATEGORIES.map((cat) => (
          <div key={cat.label} style={{ marginBottom: '14px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '8px',
              color: 'var(--text-dim)',
              letterSpacing: '2px',
              marginBottom: '8px',
              textTransform: 'uppercase',
              borderLeft: '2px solid var(--neon-blue)',
              paddingLeft: '8px',
            }}>
              {cat.label}
            </div>
            <div className="skills-grid">
              {SKILLS.filter(s => cat.skills.includes(s.name)).map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
