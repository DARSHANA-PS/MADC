// src/components/Faculty.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUserTie,
  FaChalkboardTeacher,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaCrown,
  FaMoneyBillWave
} from 'react-icons/fa';
import './Faculty.css';

const Faculty = () => {
  // Faculty Advisors Data
  const advisors = [
    {
      id: 1,
      name: "Dr. Faculty Name",
      role: "Club Coordinator",
      department: "Dept. of CSE",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      email: "faculty@college.edu",
      phone: "+91 98765 43210",
      linkedin: "https://linkedin.com"
    },
    {
      id: 2,
      name: "Prof. Co-Coordinator",
      role: "Co-Coordinator",
      department: "Dept. of CSE",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      email: "cocoordinator@college.edu",
      phone: "+91 98765 43211",
      linkedin: "https://linkedin.com"
    }
  ];

  // Grouped Office Bearers
  const secretary = {
    name: "Alex Johnson",
    role: "Secretary",
    year: "4th Year",
    phone: "+91 98765 43211",
    email: "alex@mail.com",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&crop=face",
    linkedin: "https://linkedin.com",
    category: "secretary"
  };

  const jointSecretary = {
    name: "Sophia Martinez",
    role: "Joint Secretary",
    year: "3rd Year",
    phone: "+91 98765 43214",
    email: "sophia@mail.com",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face",
    linkedin: "https://linkedin.com",
    category: "joint-secretary"
  };

  const treasurer = {
    name: "Emily Davis",
    role: "Treasurer",
    year: "4th Year",
    phone: "+91 98765 43212",
    email: "emily@mail.com",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
    linkedin: "https://linkedin.com",
    category: "treasurer"
  };

  const jointTreasurer = {
    name: "James Wilson",
    role: "Joint Treasurer",
    year: "3rd Year",
    phone: "+91 98765 43213",
    email: "james@mail.com",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
    linkedin: "https://linkedin.com",
    category: "joint-treasurer"
  };

  const members = [
    { name: "Member 1", role: "Executive Member", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face" },
    { name: "Member 2", role: "Executive Member", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face" },
    { name: "Member 3", role: "Executive Member", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face" },
    { name: "Member 4", role: "Executive Member", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face" }
  ];

  // Helper Card Component
  const BearerCard = ({ data, size = "normal" }) => (
    <motion.div
      className={`bearer-card-modern ${size === 'large' ? 'large-card' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="bearer-header" style={{ background: getRoleColor(data.category || 'member') }}>
        <div className="bearer-role-icon">
          {data.role.includes('Secretary') ? <FaCrown /> : <FaMoneyBillWave />}
        </div>
        <span className="bearer-role-text">{data.role}</span>
      </div>

      <div className="bearer-content">
        <div className="bearer-img-container">
          <img src={data.image} alt={data.name} />
        </div>

        <h3 className="bearer-name">{data.name}</h3>
        {data.year && <p className="bearer-year">{data.year}</p>}

        <div className="bearer-actions">
          {data.phone && <a href={`tel:${data.phone}`} title="Call"><FaPhone /></a>}
          {data.email && <a href={`mailto:${data.email}`} title="Email"><FaEnvelope /></a>}
          {data.linkedin && <a href={data.linkedin} title="LinkedIn"><FaLinkedin /></a>}
        </div>
      </div>
    </motion.div>
  );

  const getRoleColor = (category) => {
    switch (category) {
      case 'secretary': return 'linear-gradient(135deg, #ffd700 0%, #fdb931 100%)';
      case 'joint-secretary': return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
      case 'treasurer': return 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)';
      case 'joint-treasurer': return 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)';
      default: return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
  };

  return (
    <>
      {/* ==================== FACULTY SECTION ==================== */}
      <section className="faculty section" id="faculty">
        <div className="section-bg-text">FACULTY</div>

        <div className="faculty-advisors-section">
          <motion.h2
            className="section-title"
            data-aos="fade-up"
          >
            Faculty Advisors
          </motion.h2>

          <div className="advisors-grid">
            {advisors.map((advisor, index) => (
              <motion.div
                key={advisor.id}
                className="advisor-card glass-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
                whileHover={{ y: -10 }}
              >
                <div className="advisor-image-wrapper">
                  <img src={advisor.image} alt={advisor.name} />
                  <div className="advisor-overlay">
                    <div className="social-links">
                      <a href={`tel:${advisor.phone}`}><FaPhone /></a>
                      <a href={`mailto:${advisor.email}`}><FaEnvelope /></a>
                      <a href={advisor.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    </div>
                  </div>
                </div>
                <div className="advisor-info">
                  <h3>{advisor.name}</h3>
                  <p className="role">{advisor.role}</p>
                  <p className="department">{advisor.department}</p>
                  <div className="advisor-phone">
                    <FaPhone style={{ fontSize: '0.8rem', marginRight: '8px' }} />
                    {advisor.phone}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MEMBERS / TEAM SECTION ==================== */}
      <section className="members-section section" id="members">
        <div className="section-bg-text" style={{ top: '20%' }}>TEAM</div>

        <motion.h2
          className="section-title"
          data-aos="fade-up"
        >
          Our Team
        </motion.h2>

        <div className="team-hierarchy">
          {/* TIER 1: Secretary */}
          <div className="tier-row tier-1">
            <BearerCard data={secretary} size="large" />
          </div>

          {/* TIER 2: Joint Sec & Treasurer */}
          <div className="tier-row tier-2">
            <BearerCard data={jointSecretary} />
            <BearerCard data={treasurer} />
          </div>

          {/* TIER 3: Joint Treasurer */}
          <div className="tier-row tier-3">
            <BearerCard data={jointTreasurer} />
          </div>

          {/* TIER 4: Club Members */}
          <motion.h3
            className="sub-section-title"
            data-aos="fade-up"
          >
            Club Members
          </motion.h3>

          <div className="members-grid-simple">
            {members.map((m, i) => (
              <motion.div
                key={i}
                className="simple-member-card"
                data-aos="zoom-in"
                data-aos-delay={i * 50}
              >
                <img src={m.image} alt={m.name} />
                <h4>{m.name}</h4>
                <p>{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Faculty;