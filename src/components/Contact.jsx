import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    alert("Thank you for your message! This is a frontend demo.");
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-container">
          <div className="contact-info glass">
            <h3>Let's talk about everything!</h3>
            <p>Don't like forms? Send me an email. 👋</p>

            <div className="info-items">
              <div className="info-item">
                <Mail className="text-gradient" size={24} />
                <span>nandish.s22@iiits.in</span>
              </div>
              <div className="info-item">
                <Phone className="text-gradient" size={24} />
                <span> +91 9502586177</span>
              </div>
              <div className="info-item">
                <MapPin className="text-gradient" size={24} />
                <span>IIIT SRICITY</span>
              </div>
            </div>
          </div>

          <form className="contact-form glass" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="Project Proposal" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can I help you?" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
