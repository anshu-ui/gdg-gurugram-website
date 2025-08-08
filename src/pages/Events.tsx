import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Events.css';

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  description: string;
  category: string;
  isPast: boolean;
}

const Events = () => {
  // Sample events data
  const eventsData: Event[] = [
    {
      id: 1,
      title: 'DevFest Gurugram 2023',
      date: 'December 15, 2023',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event1.jpg',
      description: 'Join us for the biggest developer event of the year. Learn about the latest technologies from Google and beyond.',
      category: 'conference',
      isPast: false
    },
    {
      id: 2,
      title: 'Flutter Workshop',
      date: 'January 10, 2024',
      location: 'Online',
      image: '/src/assets/event2.jpg',
      description: 'Hands-on workshop to build beautiful cross-platform applications with Flutter.',
      category: 'workshop',
      isPast: false
    },
    {
      id: 3,
      title: 'Cloud Study Jam',
      date: 'January 25, 2024',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event3.jpg',
      description: 'Deep dive into Google Cloud Platform with hands-on labs and expert guidance.',
      category: 'study-jam',
      isPast: false
    },
    {
      id: 4,
      title: 'Android Dev Summit Recap',
      date: 'November 5, 2023',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event4.jpg',
      description: 'Recap of the Android Dev Summit with discussions on the latest Android features and best practices.',
      category: 'meetup',
      isPast: true
    },
    {
      id: 5,
      title: 'Web Development with Angular',
      date: 'October 20, 2023',
      location: 'Online',
      image: '/src/assets/event5.jpg',
      description: 'Learn how to build modern web applications with Angular and Firebase.',
      category: 'workshop',
      isPast: true
    },
    {
      id: 6,
      title: 'Machine Learning Study Jam',
      date: 'September 15, 2023',
      location: 'Gurugram, Haryana',
      image: '/src/assets/event6.jpg',
      description: 'Hands-on session on machine learning concepts and TensorFlow implementation.',
      category: 'study-jam',
      isPast: true
    }
  ];

  const [filter, setFilter] = useState('upcoming');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Filter events based on past/upcoming and category
  const filteredEvents = eventsData.filter(event => {
    const matchesTimeFilter = filter === 'all' || 
                             (filter === 'upcoming' && !event.isPast) || 
                             (filter === 'past' && event.isPast);
    
    const matchesCategoryFilter = categoryFilter === 'all' || event.category === categoryFilter;
    
    return matchesTimeFilter && matchesCategoryFilter;
  });

  return (
    <div className="events-page">
      <div className="container">
        {/* Events Header */}
        <div className="events-header">
          <h1 className="section-title">Events</h1>
          <p className="section-subtitle">
            Join us at our events to learn, connect, and grow with fellow developers.
          </p>
        </div>

        {/* Filters */}
        <div className="events-filters">
          <div className="filter-group">
            <button 
              className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
              onClick={() => setFilter('upcoming')}
            >
              Upcoming Events
            </button>
            <button 
              className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
              onClick={() => setFilter('past')}
            >
              Past Events
            </button>
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Events
            </button>
          </div>

          <div className="filter-group">
            <select 
              className="category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="conference">Conferences</option>
              <option value="workshop">Workshops</option>
              <option value="meetup">Meetups</option>
              <option value="study-jam">Study Jams</option>
            </select>
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="events-grid">
            {filteredEvents.map(event => (
              <div className="event-card" key={event.id}>
                <div className="event-card-image">
                  <img src={event.image} alt={event.title} />
                  {event.isPast && <div className="event-badge past">Past</div>}
                  {!event.isPast && <div className="event-badge upcoming">Upcoming</div>}
                </div>
                <div className="event-card-content">
                  <h3>{event.title}</h3>
                  <div className="event-details">
                    <p><span>Date:</span> {event.date}</p>
                    <p><span>Location:</span> {event.location}</p>
                    <p><span>Category:</span> {event.category.charAt(0).toUpperCase() + event.category.slice(1)}</p>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <Link to={`/events/${event.id}`} className="btn btn-primary">View Details</Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-events">
            <p>No events found matching your filters.</p>
            <button className="btn btn-primary" onClick={() => { setFilter('all'); setCategoryFilter('all'); }}>Reset Filters</button>
          </div>
        )}

        {/* Call to Action */}
        <div className="events-cta">
          <h2>Want to speak at our events?</h2>
          <p>We're always looking for speakers to share their knowledge and experience with our community.</p>
          <Link to="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
};

export default Events;