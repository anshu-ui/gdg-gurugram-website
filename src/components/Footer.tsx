import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            <img src="/src/assets/gdg-logo.svg" alt="GDG Gurugram" />
            <h3>GDG Gurugram</h3>
            <p>Google Developer Group Gurugram is a local community of developers interested in Google's developer technology.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-links-column">
              <h4>Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/events">Events</Link></li>
                <li><Link to="/gallery">Gallery</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div className="footer-links-column">
              <h4>Community</h4>
              <ul>
                <li><a href="https://developers.google.com/community/gdg" target="_blank" rel="noopener noreferrer">Google Developers</a></li>
                <li><a href="https://developers.google.com/community/devfest" target="_blank" rel="noopener noreferrer">DevFest</a></li>
                <li><a href="https://developers.google.com/womentechmakers" target="_blank" rel="noopener noreferrer">Women Techmakers</a></li>
                <li><a href="https://developers.google.com/community/gdsc" target="_blank" rel="noopener noreferrer">Google Developer Student Clubs</a></li>
              </ul>
            </div>
            
            <div className="footer-links-column">
              <h4>Connect</h4>
              <ul className="social-links">
                <li><a href="https://twitter.com/gdggurugram" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                <li><a href="https://www.linkedin.com/company/gdg-gurugram" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://www.instagram.com/gdggurugram" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="https://www.youtube.com/c/gdggurugram" target="_blank" rel="noopener noreferrer">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} GDG Gurugram. All rights reserved.</p>
          <p>Made with ❤️ by the GDG Gurugram Team</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;