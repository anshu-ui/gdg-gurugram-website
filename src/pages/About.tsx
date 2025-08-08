import '../styles/About.css';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'GDG Organizer',
      image: '/src/assets/team1.jpg',
      bio: 'Google Developer Expert in Web Technologies with over 8 years of experience in frontend development.',
      social: {
        linkedin: 'https://linkedin.com/',
        twitter: 'https://twitter.com/',
        github: 'https://github.com/'
      }
    },
    {
      id: 2,
      name: 'Rahul Verma',
      role: 'Co-organizer',
      image: '/src/assets/team2.jpg',
      bio: 'Full-stack developer specializing in React and Node.js. Passionate about building developer communities.',
      social: {
        linkedin: 'https://linkedin.com/',
        twitter: 'https://twitter.com/',
        github: 'https://github.com/'
      }
    },
    {
      id: 3,
      name: 'Ananya Patel',
      role: 'Event Coordinator',
      image: '/src/assets/team3.jpg',
      bio: 'Community builder and event management specialist with a background in marketing and communications.',
      social: {
        linkedin: 'https://linkedin.com/',
        twitter: 'https://twitter.com/',
        github: 'https://github.com/'
      }
    },
    {
      id: 4,
      name: 'Vikram Singh',
      role: 'Technical Lead',
      image: '/src/assets/team4.jpg',
      bio: 'Android developer and Google Developer Expert in Kotlin. Loves to mentor new developers.',
      social: {
        linkedin: 'https://linkedin.com/',
        twitter: 'https://twitter.com/',
        github: 'https://github.com/'
      }
    }
  ];

  return (
    <div className="about-page">
      <div className="container">
        {/* About Header */}
        <div className="about-header">
          <h1 className="section-title">About GDG Gurugram</h1>
          <p className="section-subtitle">
            Building a community of developers in Gurugram interested in Google's developer technology.
          </p>
        </div>

        {/* About Content */}
        <div className="about-content">
          <div className="about-image">
            <img src="/src/assets/about-gdg.jpg" alt="GDG Gurugram Community" />
          </div>
          <div className="about-text">
            <h2>Who We Are</h2>
            <p>
              Google Developer Groups (GDGs) are community-led developer groups that focus on Google technologies. 
              GDG Gurugram was established in 2018 with the goal of creating a vibrant community of developers 
              in the Gurugram region who are interested in Google's developer technology.
            </p>
            <p>
              Our community includes developers of all skill levels, from beginners to experts, who are passionate 
              about learning, sharing knowledge, and building innovative solutions using Google technologies.
            </p>
            <h2>What We Do</h2>
            <p>
              We organize various events throughout the year, including technical workshops, study jams, hackathons, 
              and our annual flagship event, DevFest. These events provide opportunities for learning, networking, 
              and collaboration among developers.
            </p>
            <p>
              Our focus areas include Android, Web, Cloud, Machine Learning, Flutter, Firebase, and other Google 
              technologies. We aim to help developers stay updated with the latest trends and best practices in 
              these technologies.
            </p>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="mission-vision">
          <div className="mission-box">
            <h2>Our Mission</h2>
            <p>
              To create an inclusive and supportive environment for developers to learn, share knowledge, 
              and collaborate on projects using Google technologies.
            </p>
          </div>
          <div className="vision-box">
            <h2>Our Vision</h2>
            <p>
              To be the premier developer community in Gurugram, fostering innovation and professional growth 
              through technology education and collaboration.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            The passionate individuals behind GDG Gurugram who make everything possible.
          </p>
          
          <div className="team-grid">
            {teamMembers.map(member => (
              <div className="team-card" key={member.id}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-social">
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <i className="fab fa-linkedin"></i>
                    </a>
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href={member.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <i className="fab fa-github"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Community Values */}
        <div className="values-section">
          <h2 className="section-title">Our Community Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Inclusivity</h3>
              <p>We welcome developers of all backgrounds, experience levels, and interests.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>We encourage creative thinking and innovative approaches to problem-solving.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-hands-helping"></i>
              </div>
              <h3>Collaboration</h3>
              <p>We believe in the power of working together to achieve greater results.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>Continuous Learning</h3>
              <p>We promote lifelong learning and knowledge sharing within our community.</p>
            </div>
          </div>
        </div>

        {/* Join Us CTA */}
        <div className="about-cta">
          <h2>Join Our Community</h2>
          <p>
            Become a part of GDG Gurugram and connect with fellow developers, learn new skills, 
            and grow your professional network.
          </p>
          <div className="cta-buttons">
            <a href="/register" className="btn btn-primary">Register Now</a>
            <a href="/contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;