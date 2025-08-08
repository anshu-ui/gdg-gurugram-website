import { useState } from 'react';
import '../styles/Registration.css';

const Registration = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    profession: '',
    company: '',
    experience: '',
    interests: [] as string[],
    hearAbout: '',
    newsletter: true
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ''
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prevData => ({
        ...prevData,
        [name]: checked
      }));
    } else {
      setFormData(prevData => ({
        ...prevData,
        [name]: value
      }));
    }
  };

  // Handle checkbox group changes
  const handleInterestChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    
    setFormData(prevData => {
      const updatedInterests = checked
        ? [...prevData.interests, value]
        : prevData.interests.filter(interest => interest !== value);
      
      return {
        ...prevData,
        interests: updatedInterests
      };
    });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email) {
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
    // In a real application, you would send this data to your backend/Firebase
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        success: true,
        message: 'Thank you for registering! We will notify you when registration is fully open.'
      });
    }, 1000);
  };

  return (
    <div className="registration-page">
      <div className="container">
        {/* Registration Header */}
        <div className="registration-header">
          <h1 className="section-title">Join GDG Gurugram</h1>
          <p className="section-subtitle">
            Register your interest to become a part of our developer community.
          </p>
        </div>

        <div className="registration-content">
          <div className="registration-info">
            <div className="coming-soon-badge">Coming Soon</div>
            <h2>Why Join GDG Gurugram?</h2>
            <ul className="benefits-list">
              <li>
                <div className="benefit-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="benefit-text">
                  <h3>Connect with Developers</h3>
                  <p>Network with like-minded developers and build valuable professional relationships.</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">
                  <i className="fas fa-laptop-code"></i>
                </div>
                <div className="benefit-text">
                  <h3>Learn New Skills</h3>
                  <p>Attend workshops, study jams, and hands-on sessions to enhance your technical skills.</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <div className="benefit-text">
                  <h3>Share Knowledge</h3>
                  <p>Present your projects, share your expertise, and contribute to the community.</p>
                </div>
              </li>
              <li>
                <div className="benefit-icon">
                  <i className="fas fa-rocket"></i>
                </div>
                <div className="benefit-text">
                  <h3>Grow Your Career</h3>
                  <p>Discover job opportunities, mentorship, and resources to advance your career.</p>
                </div>
              </li>
            </ul>

            <div className="registration-note">
              <p>
                <strong>Note:</strong> Full registration will be opening soon. By filling out this form, 
                you'll be notified when registration is fully open and will get priority access to our events.
              </p>
            </div>
          </div>

          {/* Registration Form */}
          <div className="registration-form-container">
            <h2>Register Your Interest</h2>
            
            {formStatus.submitted && formStatus.success ? (
              <div className="form-success">
                <div className="success-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <p>{formStatus.message}</p>
                <div className="next-steps">
                  <h3>Next Steps:</h3>
                  <ol>
                    <li>Check your email for a confirmation message</li>
                    <li>Follow us on social media for updates</li>
                    <li>Look out for our upcoming events</li>
                  </ol>
                </div>
                <div className="social-follow">
                  <p>Follow us:</p>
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
                  </div>
                </div>
              </div>
            ) : (
              <form className="registration-form" onSubmit={handleSubmit}>
                {formStatus.submitted && !formStatus.success && (
                  <div className="form-error">
                    <p>{formStatus.message}</p>
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="name">Full Name <span className="required">*</span></label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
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
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="profession">Profession</label>
                    <select 
                      id="profession" 
                      name="profession" 
                      value={formData.profession}
                      onChange={handleChange}
                    >
                      <option value="">Select your profession</option>
                      <option value="student">Student</option>
                      <option value="developer">Developer</option>
                      <option value="designer">Designer</option>
                      <option value="manager">Product/Project Manager</option>
                      <option value="entrepreneur">Entrepreneur</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="experience">Experience Level</label>
                    <select 
                      id="experience" 
                      name="experience" 
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="">Select your experience</option>
                      <option value="beginner">Beginner (0-2 years)</option>
                      <option value="intermediate">Intermediate (3-5 years)</option>
                      <option value="advanced">Advanced (5+ years)</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="company">Company/Institution</label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company" 
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Where you work or study"
                  />
                </div>
                
                <div className="form-group">
                  <label>Areas of Interest</label>
                  <div className="checkbox-group">
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="android" 
                        name="interests" 
                        value="android"
                        checked={formData.interests.includes('android')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="android">Android</label>
                    </div>
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="web" 
                        name="interests" 
                        value="web"
                        checked={formData.interests.includes('web')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="web">Web Development</label>
                    </div>
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="cloud" 
                        name="interests" 
                        value="cloud"
                        checked={formData.interests.includes('cloud')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="cloud">Cloud</label>
                    </div>
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="ml" 
                        name="interests" 
                        value="ml"
                        checked={formData.interests.includes('ml')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="ml">Machine Learning</label>
                    </div>
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="flutter" 
                        name="interests" 
                        value="flutter"
                        checked={formData.interests.includes('flutter')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="flutter">Flutter</label>
                    </div>
                    <div className="checkbox-item">
                      <input 
                        type="checkbox" 
                        id="firebase" 
                        name="interests" 
                        value="firebase"
                        checked={formData.interests.includes('firebase')}
                        onChange={handleInterestChange}
                      />
                      <label htmlFor="firebase">Firebase</label>
                    </div>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="hearAbout">How did you hear about us?</label>
                  <select 
                    id="hearAbout" 
                    name="hearAbout" 
                    value={formData.hearAbout}
                    onChange={handleChange}
                  >
                    <option value="">Select an option</option>
                    <option value="social">Social Media</option>
                    <option value="friend">Friend/Colleague</option>
                    <option value="event">Previous Event</option>
                    <option value="search">Search Engine</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group checkbox-single">
                  <input 
                    type="checkbox" 
                    id="newsletter" 
                    name="newsletter" 
                    checked={formData.newsletter}
                    onChange={handleChange}
                  />
                  <label htmlFor="newsletter">Subscribe to our newsletter for updates on events and activities</label>
                </div>
                
                <button type="submit" className="btn btn-primary submit-btn">
                  Register Interest
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;