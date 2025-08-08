import { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Please fill in all required fields.'
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitted: true,
        success: false,
        message: 'Please enter a valid email address.'
      });
      return;
    }

    // Simulate form submission success
    // In a real application, you would send this data to your backend
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you for your message! We will get back to you soon.'
      });

      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Contact Header */}
        <div className="contact-header">
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">
            Have questions or want to get involved? Reach out to us!
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Location</h3>
              <p>Gurugram, Haryana, India</p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email</h3>
              <p><a href="mailto:gdggurugram@gmail.com">gdggurugram@gmail.com</a></p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>Social Media</h3>
              <div className="social-links">
                <a href="https://twitter.com/gdggurugram" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="https://www.linkedin.com/company/gdg-gurugram" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://www.instagram.com/gdggurugram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.youtube.com/channel/gdggurugram" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Community</h3>
              <p>Join our <a href="https://meetup.com/gdg-gurugram" target="_blank" rel="noopener noreferrer">Meetup group</a> to stay updated on upcoming events.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <h2>Send Us a Message</h2>
            
            {formStatus.submitted && formStatus.success ? (
              <div className="form-success">
                <div className="success-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <p>{formStatus.message}</p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setFormStatus(prev => ({ ...prev, submitted: false }))}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {formStatus.submitted && !formStatus.success && (
                  <div className="form-error">
                    <p>{formStatus.message}</p>
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="name">Name <span className="required">*</span></label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email <span className="required">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject of your message"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message <span className="required">*</span></label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    rows={6}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-container">
            {/* In a real application, you would embed a Google Map here */}
            <div className="map-placeholder">
              <p>Google Maps will be embedded here</p>
              <p className="map-note">For implementation, you'll need to use the Google Maps API</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is GDG Gurugram?</h3>
              <p>
                GDG Gurugram is a local community of developers interested in Google's developer technology. 
                We organize events, workshops, and meetups to help developers learn and grow.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>How can I join GDG Gurugram?</h3>
              <p>
                You can join our community by registering on our website and attending our events. 
                Follow us on social media to stay updated on upcoming activities.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Are your events free to attend?</h3>
              <p>
                Most of our events are free to attend. Some special events or workshops might have a nominal fee 
                to cover expenses. Check the event details for specific information.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>How can I speak at one of your events?</h3>
              <p>
                We're always looking for speakers! If you're interested in sharing your knowledge, 
                please fill out our contact form with your proposed topic and we'll get back to you.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Can my company sponsor GDG Gurugram?</h3>
              <p>
                Yes, we welcome sponsorships from companies that align with our community values. 
                Please contact us for more information about sponsorship opportunities.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Do I need to be an expert to join?</h3>
              <p>
                Not at all! Our community welcomes developers of all skill levels, from beginners to experts. 
                We have events and resources for everyone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;