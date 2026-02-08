// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaMobileAlt, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaHeart
} from 'react-icons/fa';
import { Link } from 'react-scroll';
import './Footer.css';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'Faculty', to: 'faculty' },
    { name: 'Members', to: 'members' },
    { name: 'Events', to: 'events' },
    { name: 'Gallery', to: 'gallery' },
    { name: 'OD Sheets', to: 'odsheet' }
  ];

  const socialLinks = [
    { icon: <FaInstagram />, url: 'https://instagram.com/madc', label: 'Instagram' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/company/madc', label: 'LinkedIn' },
    { icon: <FaGithub />, url: 'https://github.com/madc', label: 'GitHub' },
    { icon: <FaTwitter />, url: 'https://twitter.com/madc', label: 'Twitter' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand Section */}
        <motion.div 
          className="footer-brand"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="brand-logo">
            <FaMobileAlt />
            <span>MADC</span>
          </div>
          <p className="brand-description">
            Mobile Application Development Club - Empowering students to build 
            innovative mobile solutions and shaping the future of app development.
          </p>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <a 
                key={index} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer"
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div 
          className="footer-links"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div 
          className="footer-contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h4>Contact Us</h4>
          <div className="contact-items">
            <div className="contact-item">
              <FaMapMarkerAlt />
              <span>Department of CSE, XYZ College of Engineering</span>
            </div>
            <div className="contact-item">
              <FaEnvelope />
              <a href="mailto:madc@college.edu">madc@college.edu</a>
            </div>
            <div className="contact-item">
              <FaPhone />
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>
          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div 
          className="footer-newsletter"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h4>Stay Updated</h4>
          <p>Subscribe to get updates about upcoming events</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © 2024 Mobile Application Development Club. Made with 
          <FaHeart className="heart-icon" /> by MADC Team
        </p>
      </div>
    </footer>
  );
};

export default Footer;