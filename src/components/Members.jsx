// src/components/Members.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPhone,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaCrown,
  FaMoneyBillWave,
  FaStar,
  FaUserTie
} from 'react-icons/fa';
import './Members.css';

const Members = () => {
  // Only Office Bearers as requested
  const members = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Secretary",
      category: "secretary",
      year: "4th Year",
      phone: "+91 98765 43211",
      email: "alex@mail.com",
      github: "https://github.com/alex",
      linkedin: "https://linkedin.com/in/alex",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop&crop=face",
      skills: ["Leadership", "Management"]
    },
    {
      id: 2,
      name: "Sophia Martinez",
      role: "Joint Secretary",
      category: "joint-secretary",
      year: "3rd Year",
      phone: "+91 98765 43214",
      email: "sophia@mail.com",
      github: "https://github.com/sophia",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face",
      skills: ["Coordination", "Planning"]
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Treasurer",
      category: "treasurer",
      year: "4th Year",
      phone: "+91 98765 43212",
      email: "emily@mail.com",
      github: "https://github.com/emily",
      linkedin: "https://linkedin.com/in/emily",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face",
      skills: ["Finance", "Budgeting"]
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Joint Treasurer",
      category: "joint-treasurer",
      year: "3rd Year",
      phone: "+91 98765 43213",
      email: "james@mail.com",
      github: "https://github.com/james",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face",
      skills: ["Accounts", "Logistics"]
    }
  ];

  const getRoleBadgeColor = (category) => {
    const colors = {
      secretary: '#ffd700',       // Gold
      'joint-secretary': '#f093fb', // Pink/Purple
      treasurer: '#00ff88',       // Green
      'joint-treasurer': '#4facfe'  // Blue
    };
    return colors[category] || '#667eea';
  };

  return (
    <section className="members section" id="members">
      <h2 className="section-title" data-aos="fade-up">Our Team</h2>

      {/* Members Grid - No filters needed for just 4 items */}
      <motion.div className="members-grid" layout>
        <AnimatePresence mode="popLayout">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              className="member-card glass-card"
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="member-image-container">
                <img src={member.image} alt={member.name} />
                <div className="member-overlay">
                  <div className="social-links">
                    <a href={`tel:${member.phone}`}><FaPhone /></a>
                    <a href={`mailto:${member.email}`}><FaEnvelope /></a>
                    {member.github && <a href={member.github} target="_blank" rel="noopener noreferrer"><FaGithub /></a>}
                    {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>}
                  </div>
                </div>
                <div
                  className="role-badge"
                  style={{ background: `linear-gradient(135deg, ${getRoleBadgeColor(member.category)}, ${getRoleBadgeColor(member.category)}88)` }}
                >
                  {member.role === 'Secretary' && <FaCrown style={{ marginRight: '5px' }} />}
                  {member.role === 'Treasurer' && <FaMoneyBillWave style={{ marginRight: '5px' }} />}
                  {member.role}
                </div>
              </div>

              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                {member.year && <p className="year">{member.year}</p>}
                {member.skills && (
                  <div className="skills">
                    {member.skills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Members;