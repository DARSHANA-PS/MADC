// src/components/Gallery.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryEvents = [
    {
      id: 1,
      name: "Flutter Workshop 2023",
      date: "December 2023",
      coverImage: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600",
      images: [
        "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800",
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800",
        "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
      ]
    },
    {
      id: 2,
      name: "Hackathon 2023",
      date: "November 2023",
      coverImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600",
      images: [
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
        "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?w=800",
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
      ]
    },
    {
      id: 3,
      name: "Android Bootcamp",
      date: "October 2023",
      coverImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600",
      images: [
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
        "https://images.unsplash.com/photo-1573495627361-d9b87960b12d?w=800",
        "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800"
      ]
    },
    {
      id: 4,
      name: "Tech Talk Series",
      date: "September 2023",
      coverImage: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600",
      images: [
        "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800",
        "https://images.unsplash.com/photo-1560439514-4e9645039924?w=800",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800"
      ]
    },
    {
      id: 5,
      name: "iOS Development Workshop",
      date: "August 2023",
      coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600",
      images: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800",
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800"
      ]
    },
    {
      id: 6,
      name: "Club Inauguration",
      date: "July 2023",
      coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
      images: [
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800"
      ]
    }
  ];

  const openEventGallery = (event) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
  };

  const openLightbox = (image, index) => {
    setLightboxImage(image);
    setCurrentImageIndex(index);
  };

  const navigateImage = (direction) => {
    if (!selectedEvent) return;
    const newIndex = direction === 'next'
      ? (currentImageIndex + 1) % selectedEvent.images.length
      : (currentImageIndex - 1 + selectedEvent.images.length) % selectedEvent.images.length;
    setCurrentImageIndex(newIndex);
    setLightboxImage(selectedEvent.images[newIndex]);
  };

  return (
    <section className="gallery section" id="gallery">
      <h2 className="section-title" data-aos="fade-up">Event Gallery</h2>
      <p className="section-subtitle" data-aos="fade-up">
        Relive the moments from our amazing events
      </p>

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {galleryEvents.map((event, index) => (
          <motion.div
            key={event.id}
            className="gallery-item"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            whileHover={{ scale: 1.02 }}
            onClick={() => openEventGallery(event)}
          >
            <div className="gallery-image-wrapper">
              <img src={event.coverImage} alt={event.name} />
              <div className="gallery-overlay">
                <div className="overlay-content">
                  <FaExpand className="expand-icon" />
                  <h3>{event.name}</h3>
                  <p>{event.date}</p>
                  <span className="photo-count">{event.images.length} Photos</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Event Gallery Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-backdrop" onClick={() => setSelectedEvent(null)} />
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <button className="close-btn" onClick={() => setSelectedEvent(null)}>
                <FaTimes />
              </button>
              
              <h3 className="modal-title">{selectedEvent.name}</h3>
              <p className="modal-date">{selectedEvent.date}</p>
              
              <div className="modal-gallery">
                {selectedEvent.images.map((image, index) => (
                  <motion.div
                    key={index}
                    className="modal-image"
                    whileHover={{ scale: 1.05 }}
                    onClick={() => openLightbox(image, index)}
                  >
                    <img src={image} alt={`${selectedEvent.name} ${index + 1}`} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox-backdrop" onClick={() => setLightboxImage(null)} />
            <button className="lightbox-close" onClick={() => setLightboxImage(null)}>
              <FaTimes />
            </button>
            <button className="lightbox-nav prev" onClick={() => navigateImage('prev')}>
              <FaChevronLeft />
            </button>
            <motion.img
              src={lightboxImage}
              alt="Gallery"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />
            <button className="lightbox-nav next" onClick={() => navigateImage('next')}>
              <FaChevronRight />
            </button>
            <div className="lightbox-counter">
              {currentImageIndex + 1} / {selectedEvent?.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;