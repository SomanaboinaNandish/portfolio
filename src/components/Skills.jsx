import { Code, Server, Shield, Brain } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Web Development",
      icon: <Code size={32} />,
      skills: ["React", "JavaScript (ES6+)", "HTML/CSS", "Node.js", "Vite"]
    },
    {
      title: "Backend & Systems",
      icon: <Server size={32} />,
      skills: ["Python", "Java", "SQL", "REST APIs", "Git/GitHub"]
    },
    {
      title: "Cybersecurity",
      icon: <Shield size={32} />,
      skills: ["Network Security", "Cryptography", "Penetration Testing", "OWASP"]
    },
    {
      title: "AI / ML",
      icon: <Brain size={32} />,
      skills: ["Machine Learning", "Data Analysis", "TensorFlow", "Pandas"]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass">
              <div className="skill-icon text-gradient">
                {category.icon}
              </div>
              <h3>{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
