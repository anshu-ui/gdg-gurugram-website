import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  // Sample upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      title: 'DevFest Gurugram 2023',
      date: 'December 15, 2023',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event1.jpg',
      description: 'Join us for the biggest developer event of the year. Learn about the latest technologies from Google and beyond.'
    },
    {
      id: 2,
      title: 'Flutter Workshop',
      date: 'January 10, 2024',
      location: 'Online',
      image: '/src/assets/event2.jpg',
      description: 'Hands-on workshop to build beautiful cross-platform applications with Flutter.'
    },
    {
      id: 3,
      title: 'Cloud Study Jam',
      date: 'January 25, 2024',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event3.jpg',
      description: 'Deep dive into Google Cloud Platform with hands-on labs and expert guidance.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to GDG Gurugram</h1>
          <p>A community of developers interested in Google's developer technology</p>
          <div className="hero-buttons">
            <Link to="/events" className="btn btn-primary">Explore Events</Link>
            <Link to="/registration" className="btn btn-secondary">Join Community</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="/src/assets/hero-image.svg" alt="GDG Community" />
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section">
        <div className="container">
          <h2 className="section-title">What is GDG Gurugram?</h2>
          <p className="section-subtitle">
            Google Developer Groups (GDGs) are community-led developer groups that focus on Google technologies.
          </p>
          
          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-icon blue"></div>
              <h3>Learn</h3>
              <p>Learn about Google developer technologies through our events, workshops, and resources.</p>
            </div>
            
            <div className="about-card">
              <div className="about-card-icon red"></div>
              <h3>Connect</h3>
              <p>Connect with other developers in your community who share similar interests.</p>
            </div>
            
            <div className="about-card">
              <div className="about-card-icon green"></div>
              <h3>Grow</h3>
              <p>Grow your skills, career, and network through hands-on experience and mentorship.</p>
            </div>
          </div>
          
          <div className="about-cta">
            <Link to="/about" className="btn btn-primary">Learn More About Us</Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="section events-section">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <p className="section-subtitle">
            Join us at our upcoming events to learn, connect, and grow with fellow developers.
          </p>
          
          <div className="events-grid">
            {upcomingEvents.map(event => (
              <div className="event-card" key={event.id}>
                <div className="event-card-image">
                  <img src={event.image} alt={event.title} />
                </div>
                <div className="event-card-content">
                  <h3>{event.title}</h3>
                  <div className="event-details">
                    <p><span>Date:</span> {event.date}</p>
                    <p><span>Location:</span> {event.location}</p>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <Link to={`/events/${event.id}`} className="btn btn-primary">Learn More</Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="events-cta">
            <Link to="/events" className="btn btn-secondary">View All Events</Link>
          </div>
        </div>
      </section>

      {/* Community Highlights Section */}
      <section className="section highlights-section">
        <div className="container">
          <h2 className="section-title">Community Highlights</h2>
          <p className="section-subtitle">
            Take a look at some of our past events and community activities.
          </p>
          
          <div className="highlights-gallery">
            <div className="gallery-item">
              <img src="/src/assets/gallery1.jpg" alt="Community Event" />
            </div>
            <div className="gallery-item">
              <img src="/src/assets/gallery2.jpg" alt="Workshop Session" />
            </div>
            <div className="gallery-item">
              <img src="/src/assets/gallery3.jpg" alt="DevFest" />
            </div>
            <div className="gallery-item">
              <img src="/src/assets/gallery4.jpg" alt="Coding Session" />
            </div>
          </div>
          
          <div className="highlights-cta">
            <Link to="/gallery" className="btn btn-primary">View Gallery</Link>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="section join-section">
        <div className="container">
          <div className="join-content">
            <h2>Join Our Community</h2>
            <p>Be part of a global network of developers who are passionate about Google technologies.</p>
            <Link to="/registration" className="btn btn-primary">Register Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;