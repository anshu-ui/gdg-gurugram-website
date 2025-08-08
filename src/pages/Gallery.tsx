import { useState } from 'react';
import '../styles/Gallery.css';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  event: string;
  date: string;
}

const Gallery = () => {
  // Sample gallery images data
  const galleryData: GalleryImage[] = [
    {
      id: 1,
      src: '/src/assets/gallery1.jpg',
      alt: 'DevFest 2023 Keynote',
      category: 'conference',
      event: 'DevFest 2023',
      date: 'December 2023'
    },
    {
      id: 2,
      src: '/src/assets/gallery2.jpg',
      alt: 'Flutter Workshop',
      category: 'workshop',
      event: 'Flutter Workshop',
      date: 'November 2023'
    },
    {
      id: 3,
      src: '/src/assets/gallery3.jpg',
      alt: 'Cloud Study Jam',
      category: 'study-jam',
      event: 'Cloud Study Jam',
      date: 'October 2023'
    },
    {
      id: 4,
      src: '/src/assets/gallery4.jpg',
      alt: 'Community Meetup',
      category: 'meetup',
      event: 'Monthly Meetup',
      date: 'September 2023'
    },
    {
      id: 5,
      src: '/src/assets/gallery5.jpg',
      alt: 'Android Workshop',
      category: 'workshop',
      event: 'Android Dev Workshop',
      date: 'August 2023'
    },
    {
      id: 6,
      src: '/src/assets/gallery6.jpg',
      alt: 'Women Techmakers Event',
      category: 'conference',
      event: 'Women Techmakers',
      date: 'July 2023'
    },
    {
      id: 7,
      src: '/src/assets/gallery7.jpg',
      alt: 'Web Development Session',
      category: 'workshop',
      event: 'Web Dev Workshop',
      date: 'June 2023'
    },
    {
      id: 8,
      src: '/src/assets/gallery8.jpg',
      alt: 'Hackathon Winners',
      category: 'hackathon',
      event: 'GDG Hackathon',
      date: 'May 2023'
    },
    {
      id: 9,
      src: '/src/assets/gallery9.jpg',
      alt: 'Firebase Workshop',
      category: 'workshop',
      event: 'Firebase Workshop',
      date: 'April 2023'
    },
    {
      id: 10,
      src: '/src/assets/gallery10.jpg',
      alt: 'Community Networking',
      category: 'meetup',
      event: 'Networking Event',
      date: 'March 2023'
    },
    {
      id: 11,
      src: '/src/assets/gallery11.jpg',
      alt: 'ML Study Jam',
      category: 'study-jam',
      event: 'ML Study Jam',
      date: 'February 2023'
    },
    {
      id: 12,
      src: '/src/assets/gallery12.jpg',
      alt: 'DevFest 2022',
      category: 'conference',
      event: 'DevFest 2022',
      date: 'December 2022'
    }
  ];

  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  // Filter images based on category
  const filteredImages = filter === 'all' 
    ? galleryData 
    : galleryData.filter(image => image.category === filter);

  // Open image modal
  const openModal = (image: GalleryImage) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  // Close image modal
  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="gallery-page">
      <div className="container">
        {/* Gallery Header */}
        <div className="gallery-header">
          <h1 className="section-title">Gallery</h1>
          <p className="section-subtitle">
            Take a look at the moments captured during our events and activities.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="gallery-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'conference' ? 'active' : ''}`}
            onClick={() => setFilter('conference')}
          >
            Conferences
          </button>
          <button 
            className={`filter-btn ${filter === 'workshop' ? 'active' : ''}`}
            onClick={() => setFilter('workshop')}
          >
            Workshops
          </button>
          <button 
            className={`filter-btn ${filter === 'meetup' ? 'active' : ''}`}
            onClick={() => setFilter('meetup')}
          >
            Meetups
          </button>
          <button 
            className={`filter-btn ${filter === 'study-jam' ? 'active' : ''}`}
            onClick={() => setFilter('study-jam')}
          >
            Study Jams
          </button>
          <button 
            className={`filter-btn ${filter === 'hackathon' ? 'active' : ''}`}
            onClick={() => setFilter('hackathon')}
          >
            Hackathons
          </button>
        </div>

        {/* Gallery Grid */}
        {filteredImages.length > 0 ? (
          <div className="gallery-grid">
            {filteredImages.map(image => (
              <div className="gallery-item" key={image.id} onClick={() => openModal(image)}>
                <img src={image.src} alt={image.alt} />
                <div className="gallery-item-overlay">
                  <div className="gallery-item-info">
                    <h3>{image.event}</h3>
                    <p>{image.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-images">
            <p>No images found matching your filter.</p>
            <button className="btn btn-primary" onClick={() => setFilter('all')}>Show All Images</button>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div className="gallery-modal" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>&times;</button>
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <div className="modal-info">
                <h3>{selectedImage.event}</h3>
                <p>{selectedImage.date}</p>
                <p className="modal-category">{selectedImage.category.charAt(0).toUpperCase() + selectedImage.category.slice(1)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;