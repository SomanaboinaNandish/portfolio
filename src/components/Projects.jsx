import { useState } from 'react';
import { ExternalLink, Star, GitFork } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const myProjects = [
    {
      id: 1,
      name: 'AgroMart - Multivendor E-commerce',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/agromart-MERN',
      homepage: 'https://agromart-mern-frontend.onrender.com',
      description: 'A comprehensive multivendor grocery platform featuring dedicated dashboards for customers, vendors, and admins. Integrates Stripe for secure payments, subscription plans, and Chart.js for real-time vendor profit analysis.',
      language: 'MERN Stack',
      stargazers_count: 0,
      forks_count: 0,
      category: 'Web'
    },
    {
      id: 2,
      name: 'ManModes - Personal Dashboard',
      image: '/images/manmodes_cover.png',
      html_url: 'https://github.com/SomanaboinaNandish/ManModes',
      homepage: 'https://man-modes.vercel.app',
      description: 'A robust personal improvement dashboard offering a suite of productivity tools. Features include a Pomodoro timer, habit tracker, workout scheduler, and secure authentication flow, built beautifully with Radix UI and Tailwind CSS.',
      language: 'TypeScript / React',
      stargazers_count: 0,
      forks_count: 1,
      category: 'Web'
    },
    {
      id: 3,
      name: 'StudySphere MVC',
      image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/StudySphere_mvc',
      homepage: '',
      description: 'A full-stack web application implementing the Model-View-Controller (MVC) architecture. Engineered using Node.js and EJS templates, demonstrating strong backend routing and middleware integration skills.',
      language: 'Node.js / Express',
      stargazers_count: 0,
      forks_count: 0,
      category: 'Web'
    },
    {
      id: 4,
      name: 'TrueScan - Threat Detection',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/TrueScan',
      homepage: '',
      description: 'A real-time ML-powered URL threat detection web app. Uses a trained Random Forest classifier to identify phishing and malicious URLs with 99%+ accuracy. Features a Flask REST API backend with a modern cyberpunk UI.',
      language: 'Python / ML',
      stargazers_count: 0,
      forks_count: 0,
      category: 'Cybersecurity'
    },
    {
      id: 5,
      name: 'Secure File Transfer',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/secure-file-transfering',
      homepage: '',
      description: 'A cybersecurity application designed for secure, encrypted end-to-end file transfers. Implements robust encryption protocols and a secure visualizer UI to ensure data integrity over the network.',
      language: 'Python / Cryptography',
      stargazers_count: 0,
      forks_count: 0,
      category: 'Cybersecurity'
    },
    {
      id: 6,
      name: 'Empathy Engine',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/Empathy_engine',
      homepage: '',
      description: 'An advanced Generative AI application built to understand and respond with emotional intelligence. Leverages large language models (LLMs) and prompt engineering to create empathetic user interactions.',
      language: 'Generative AI / NLP',
      stargazers_count: 0,
      forks_count: 0,
      category: 'AI'
    },
    {
      id: 7,
      name: 'AI Interviewer Bot',
      image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/Ai-Interviewer',
      homepage: '',
      description: 'An intelligent AI-driven mock interview system. It simulates real-time technical and behavioral interviews, analyzes user responses, and provides comprehensive feedback to help candidates improve their skills.',
      language: 'Python / OpenAI',
      stargazers_count: 0,
      forks_count: 0,
      category: 'AI'
    },
    {
      id: 8,
      name: 'Bank Loan Risk Analysis',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/SomanaboinaNandish/Bank_Loan_Analysis',
      homepage: '',
      description: 'A data science and machine learning pipeline that analyzes banking data to predict loan default risks. Features comprehensive EDA, data preprocessing, and predictive modeling using Scikit-Learn.',
      language: 'Python / Data Science',
      stargazers_count: 0,
      forks_count: 0,
      category: 'AI'
    },
    {
      id: 9,
      name: 'OptimaCore Low Latency Framework',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
      html_url: 'https://github.com/OptimaCore/OptimaCore_RealTimeLowLatencyFramework',
      homepage: '',
      description: 'A real-time, low-latency cloud infrastructure framework optimized for high-performance distributed systems. Engineered to handle high-throughput data streams with minimal delay.',
      language: 'Cloud / Systems',
      stargazers_count: 0,
      forks_count: 0,
      category: 'Cloud'
    }
  ];

  const categories = ['All', 'Web', 'Cloud', 'AI', 'Cybersecurity'];

  const filteredProjects = myProjects.filter(project => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="project-filters">
          {categories.map(category => (
            <button 
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card glass">
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.name} className="project-image" />
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.name}</h3>
                  <div className="project-links">
                    <a href={project.html_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repo">
                      <FaGithub size={20} />
                    </a>
                    {project.homepage && (
                      <a href={project.homepage} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="project-desc">
                  {project.description}
                </p>
                
                <div className="project-footer">
                  <div className="tech-stack">
                    <span className="tech-tag">{project.language}</span>
                  </div>
                  <div className="project-stats">
                    <span><Star size={16} /> {project.stargazers_count}</span>
                    <span><GitFork size={16} /> {project.forks_count}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredProjects.length === 0 && (
            <div className="no-projects">More projects coming soon in the "{filter}" category!</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
