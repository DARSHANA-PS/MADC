// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaAndroid, FaApple, FaReact, FaRocket, FaArrowDown } from 'react-icons/fa';
import { Link } from 'react-scroll';
import ParticleBackground from './ParticleBackground';
import './Hero.css';

const Hero = () => {
  const floatingIcons = [
    { icon: <FaAndroid />, delay: 0 },
    { icon: <FaApple />, delay: 0.2 },
    { icon: <FaReact />, delay: 0.4 },
  ];

  return (
    <section className="hero" id="hero">
      <ParticleBackground />
      
      {/* Floating Icons */}
      <div className="floating-icons">
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className="floating-icon"
            initial={{ opacity: 0, y: 50 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              delay: item.delay,
              duration: 0.5,
              rotate: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            style={{
              animation: `float ${3 + index}s ease-in-out infinite`
            }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <FaRocket /> Welcome to the Future
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Mobile Application
          <br />
          <span className="gradient-text">Development Club</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Empowering students to build innovative mobile solutions
          <br />
          Learn • Create • Innovate
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link to="events" smooth={true} duration={500}>
            <button className="btn-primary">
              <FaRocket /> Explore Events
            </button>
          </Link>
          <Link to="members" smooth={true} duration={500}>
            <button className="btn-secondary">Meet Our Team</button>
          </Link>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            delay: 1,
            y: { duration: 1.5, repeat: Infinity }
          }}
        >
          <Link to="faculty" smooth={true} duration={500}>
            <FaArrowDown />
            <span>Scroll Down</span>
          </Link>
        </motion.div>
      </div>

      {/* Animated Background Shapes */}
      <div className="hero-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
    </section>
  );
};

export default Hero;