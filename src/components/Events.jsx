// src/components/Events.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers, FaArrowRight, FaCheck } from 'react-icons/fa';
import './Events.css';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: "Flutter Workshop 2024",
      date: "March 15, 2024",
      time: "10:00 AM - 4:00 PM",
      venue: "Seminar Hall - Block A",
      description: "Learn to build cross-platform mobile apps with Flutter. Hands-on session covering widgets, state management, and API integration.",
      registrations: 85,
      maxParticipants: 100,
      tags: ["Workshop", "Flutter", "Beginner Friendly"],
      status: "open"
    },
    {
      id: 2,
      title: "App Development Hackathon",
      date: "March 25-26, 2024",
      time: "24 Hours",
      venue: "Innovation Hub",
      description: "48-hour hackathon to build innovative mobile solutions. Amazing prizes worth ₹50,000!",
      registrations: 45,
      maxParticipants: 50,
      tags: ["Hackathon", "Competition", "Prizes"],
      status: "open"
    },
    {
      id: 3,
      title: "React Native Masterclass",
      date: "April 5, 2024",
      time: "2:00 PM - 6:00 PM",
      venue: "Computer Lab 3",
      description: "Advanced React Native concepts including navigation, native modules, and performance optimization.",
      registrations: 50,
      maxParticipants: 50,
      tags: ["Masterclass", "React Native", "Advanced"],
      status: "full"
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Android Development Basics",
      date: "February 20, 2024",
      participants: 78,
      status: "completed"
    },
    {
      id: 5,
      title: "iOS App Design Workshop",
      date: "February 10, 2024",
      participants: 45,
      status: "completed"
    },
    {
      id: 6,
      title: "Mobile UI/UX Fundamentals",
      date: "January 25, 2024",
      participants: 92,
      status: "completed"
    }
  ];

  return (
    <section className="events section" id="events">
      <h2 className="section-title" data-aos="fade-up">Events</h2>

      {/* Tab Navigation */}
      <div className="events-tabs" data-aos="fade-up">
        <button
          className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          <FaCalendarAlt /> Upcoming Events
        </button>
        <button
          className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
          onClick={() => setActiveTab('past')}
        >
          <FaCheck /> Past Events
        </button>
      </div>

      {/* Upcoming Events */}
      {activeTab === 'upcoming' && (
        <div className="events-container">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="event-card glass-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="event-header">
                <div className="event-date-badge">
                  <span className="month">{event.date.split(' ')[0]}</span>
                  <span className="day">{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div className="event-status">
                  <span className={`status-badge ${event.status}`}>
                    {event.status === 'open' ? 'Registration Open' : 'Full'}
                  </span>
                </div>
              </div>

              <h3 className="event-title">{event.title}</h3>
              <p className="event-description">{event.description}</p>

              <div className="event-details">
                <div className="detail-item">
                  <FaClock />
                  <span>{event.time}</span>
                </div>
                <div className="detail-item">
                  <FaMapMarkerAlt />
                  <span>{event.venue}</span>
                </div>
                <div className="detail-item">
                  <FaUsers />
                  <span>{event.registrations}/{event.maxParticipants} Registered</span>
                </div>
              </div>

              <div className="event-tags">
                {event.tags.map((tag, i) => (
                  <span key={i} className="event-tag">{tag}</span>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="registration-progress">
                <div
                  className="progress-bar"
                  style={{ width: `${(event.registrations / event.maxParticipants) * 100}%` }}
                ></div>
              </div>

              <button
                className={`register-btn ${event.status === 'full' ? 'disabled' : ''}`}
                onClick={() => event.status === 'open' && alert(`Registration for ${event.title} is opening soon!`)}
              >
                {event.status === 'open' ? (
                  <>Register Now <FaArrowRight /></>
                ) : (
                  'Waitlist'
                )}
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Past Events */}
      {activeTab === 'past' && (
        <div className="past-events-grid">
          {pastEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="past-event-card glass-card"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="past-event-icon">
                <FaCheck />
              </div>
              <h4>{event.title}</h4>
              <p className="past-date">{event.date}</p>
              <p className="participants">{event.participants} Participants</p>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Events;