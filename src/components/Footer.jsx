import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="text-gradient">Portfolio.</h2>
            <p>Building digital experiences that matter.</p>
          </div>
          
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Nandish Somanaboina. All rights reserved.
          </p>
          <p className="made-with">
            Made with <Heart size={16} className="heart-icon" fill="currentColor" /> by Nandish
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
