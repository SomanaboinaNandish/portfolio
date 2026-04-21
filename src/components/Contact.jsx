import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending....");
    
    const formData = new FormData(event.target);

    // 🔴 IMPORTANT: Replace this placeholder with your actual Web3Forms access key
    // Get your free key at: https://web3forms.com/
    formData.append("access_key", "858fe76a-d51e-4187-8742-c9ba6951b5be");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully! 🎉");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error(error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
      // Clear the success/error message after 5 seconds
      setTimeout(() => setResult(""), 5000);
    }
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
                <span>+91 9502586177</span>
              </div>
              <div className="info-item">
                <MapPin className="text-gradient" size={24} />
                <span>IIIT SRICITY</span>
              </div>
            </div>
          </div>

          <form className="contact-form glass" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Project Proposal" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="How can I help you?" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : (
                <>Send Message <Send size={18} /></>
              )}
            </button>
            
            {result && (
              <div style={{ marginTop: '1rem', color: result.includes('Error') || result.includes('wrong') ? 'red' : 'var(--primary-color)', fontWeight: '500' }}>
                {result}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
