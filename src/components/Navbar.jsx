// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import {
  FaHome,
  FaUsers,
  FaUserTie,
  FaCalendarAlt,
  FaImages,
  FaFileDownload,
  FaRocket,
  FaTimes
} from 'react-icons/fa';

// Your logo
import clubLogo from '../assets/logo.png';

import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Navigation items
  const navItems = [
    { name: 'Home', to: 'hero', icon: <FaHome />, color: '#667eea' },
    { name: 'Faculty', to: 'faculty', icon: <FaUserTie />, color: '#f5576c' },
    { name: 'Team', to: 'members', icon: <FaUsers />, color: '#00f2fe' },
    { name: 'Events', to: 'events', icon: <FaCalendarAlt />, color: '#f093fb' },
    { name: 'Gallery', to: 'gallery', icon: <FaImages />, color: '#4facfe' },
    { name: 'OD Sheet', to: 'odsheet', icon: <FaFileDownload />, color: '#00ff88' }
  ];

  // Scroll detection
  useEffect(function () {
    function handleScroll() {
      setScrolled(window.scrollY > 30);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return function () {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Open circular menu
  function openMenu() {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }

  // Close circular menu
  function closeMenu() {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  }

  // Handle navigation
  function handleNav() {
    closeMenu();
  }

  // Calculate circular position
  function getPosition(index, total) {
    const angle = (index * (360 / total)) - 90; // Start from top
    const radius = 120;
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius;
    return { x, y };
  }

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <nav className={scrolled ? 'main-nav scrolled' : 'main-nav'}>
        <div className="nav-wrapper">

          {/* LOGO - CLICK TO OPEN MENU */}
          <div className={`logo-container ${isOpen ? 'active' : ''}`} onClick={isOpen ? closeMenu : openMenu}>
            <img src={clubLogo} alt="MADC" className="logo-image" />
            <span className="logo-text">MADC</span>
          </div>

          {/* DESKTOP NAV */}
          <ul className="nav-links-desktop">
            {navItems.map(function (item) {
              return (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    spy={true}
                    smooth={true}
                    duration={100}
                    offset={-70}
                    className="nav-link-item"
                    activeClass="link-active"
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* DESKTOP CTA */}
          <div className="nav-cta-desktop">
            <Link to="events" smooth={true} duration={100} offset={-70}>
              <button className="nav-cta-btn">
                <FaRocket /> Join
              </button>
            </Link>
          </div>

        </div>
      </nav>

      {/* ========== CIRCULAR MENU OVERLAY ========== */}
      {isOpen && (
        <div className="circle-overlay">

          {/* Background - Click to close */}
          <div className="circle-bg" onClick={closeMenu}></div>

          {/* Circular Menu Container */}
          <div className="circle-menu">

            {/* Decorative Rings */}
            <div className="circle-ring ring-1"></div>
            <div className="circle-ring ring-2"></div>
            <div className="circle-ring ring-3"></div>

            {/* Center Close Button */}
            <div className="circle-center" onClick={closeMenu}>
              <FaTimes />
              <span>Close</span>
            </div>

            {/* Navigation Icons in Circle */}
            {navItems.map(function (item, index) {
              const pos = getPosition(index, navItems.length);
              return (
                <div
                  key={item.name}
                  className="circle-item"
                  style={{
                    transform: 'translate(' + pos.x + 'px, ' + pos.y + 'px)'
                  }}
                >
                  <Link
                    to={item.to}
                    smooth={true}
                    duration={100}
                    offset={-70}
                    onClick={handleNav}
                  >
                    <div
                      className="circle-icon"
                      style={{
                        background: 'linear-gradient(135deg, ' + item.color + ', ' + item.color + '99)',
                        boxShadow: '0 5px 25px ' + item.color + '60'
                      }}
                    >
                      {item.icon}
                    </div>
                    <span className="circle-label">{item.name}</span>
                  </Link>
                </div>
              );
            })}

          </div>

          {/* Join Button at Bottom */}
          <div className="circle-join">
            <Link to="events" smooth={true} duration={300} offset={-70} onClick={handleNav}>
              <button className="circle-join-btn">
                <FaRocket /> Join Our Club
              </button>
            </Link>
          </div>

        </div>
      )}
    </>
  );
}

export default Navbar;