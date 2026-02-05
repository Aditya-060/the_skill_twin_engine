import { useState } from 'react';

const SkillsChart = () => {
  const [activeSkill, setActiveSkill] = useState(0);
  
  const skills = [
    { name: 'Technical Skills', percentage: 85 },
    { name: 'Soft Skills', percentage: 78 },
    { name: 'Leadership', percentage: 72 },
    { name: 'Communication', percentage: 88 }
  ];

  return (
    <div className="skills-chart">
      <h3>Your Skill Development</h3>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className={`skill-item ${index === activeSkill ? 'active' : ''}`}
            onMouseEnter={() => setActiveSkill(index)}
          >
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percentage">{skill.percentage}%</span>
            </div>
            <div className="skill-bar">
              <div 
                className="skill-progress" 
                style={{ 
                  width: `${index === activeSkill ? skill.percentage : 0}%`,
                  transition: 'width 1s ease'
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsChart;