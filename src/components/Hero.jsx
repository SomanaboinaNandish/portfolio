import { ArrowRight, Mail, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Hero.css';
import resumeUrl from '../assets/nandish_resume.pdf';

const Hero = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container hero-container">
        <div className="hero-content">
          <h2 className="greeting">Hello, I'm</h2>
          <h1 className="name text-gradient">Nandish Somanaboina</h1>
          <h3 className="role">Software Developer & AI Enthusiast</h3>
          <p className="tagline">
            Computer Science student at IIIT Sricity. Passionate about backend development, scalable systems, and integrating generative AI into real-world applications.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href={resumeUrl} download="Nandish_Somanaboina_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Resume <Download size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/SomanaboinaNandish" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/nandish-somanaboina-3553b7265/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href="nandish.s22@iiits.in" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-wrapper glass">
            {/* Placeholder for an actual profile image or a nice 3D/abstract illustration */}
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Coding workspace" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
