// src/components/ODSheet.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaDownload, 
  FaCalendarAlt, 
  FaFileAlt, 
  FaCheckCircle,
  FaSearch,
  FaFilter,
  FaFilePdf,
  FaEye,
  FaTimes,
  FaUsers
} from 'react-icons/fa';
import './ODSheet.css';

const ODSheet = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMonth, setFilterMonth] = useState('all');
  const [previewSheet, setPreviewSheet] = useState(null);
  const [downloading, setDownloading] = useState(null);

  const odSheets = [
    {
      id: 1,
      eventName: "Flutter Workshop 2024",
      date: "March 15, 2024",
      month: "march",
      fileName: "OD_Flutter_Workshop_March2024.pdf",
      participants: 85,
      status: "available"
    },
    {
      id: 2,
      eventName: "App Development Hackathon",
      date: "March 25-26, 2024",
      month: "march",
      fileName: "OD_Hackathon_March2024.pdf",
      participants: 50,
      status: "available"
    },
    {
      id: 3,
      eventName: "Android Development Basics",
      date: "February 20, 2024",
      month: "february",
      fileName: "OD_Android_Basics_Feb2024.pdf",
      participants: 78,
      status: "available"
    },
    {
      id: 4,
      eventName: "iOS App Design Workshop",
      date: "February 10, 2024",
      month: "february",
      fileName: "OD_iOS_Design_Feb2024.pdf",
      participants: 45,
      status: "available"
    },
    {
      id: 5,
      eventName: "Mobile UI/UX Fundamentals",
      date: "January 25, 2024",
      month: "january",
      fileName: "OD_UIUX_Jan2024.pdf",
      participants: 92,
      status: "available"
    },
    {
      id: 6,
      eventName: "React Native Masterclass",
      date: "April 5, 2024",
      month: "april",
      fileName: "OD_ReactNative_April2024.pdf",
      participants: 50,
      status: "upcoming"
    }
  ];

  const months = [
    { value: 'all', label: 'All Months' },
    { value: 'january', label: 'January' },
    { value: 'february', label: 'February' },
    { value: 'march', label: 'March' },
    { value: 'april', label: 'April' }
  ];

  const filteredSheets = odSheets.filter(sheet => {
    const matchesSearch = sheet.eventName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = filterMonth === 'all' || sheet.month === filterMonth;
    return matchesSearch && matchesMonth;
  });

  // Generate sample OD sheet content
  const generateSamplePDF = (sheet) => {
    return `
<!DOCTYPE html>
<html>
<head>
  <title>OD Sheet - ${sheet.eventName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Times New Roman', serif; padding: 40px; max-width: 800px; margin: 0 auto; }
    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
    .logo { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
    .college { font-size: 18px; margin-bottom: 5px; }
    .dept { font-size: 16px; color: #444; }
    .title { text-align: center; font-size: 20px; font-weight: bold; margin: 30px 0; text-decoration: underline; }
    .details { margin: 20px 0; }
    .row { display: flex; margin: 15px 0; }
    .label { width: 200px; font-weight: bold; }
    .value { flex: 1; border-bottom: 1px solid #000; padding-left: 10px; }
    .table { width: 100%; border-collapse: collapse; margin: 30px 0; }
    .table th, .table td { border: 1px solid #000; padding: 12px; text-align: left; }
    .table th { background: #f0f0f0; }
    .signature { display: flex; justify-content: space-between; margin-top: 60px; }
    .sign-box { text-align: center; width: 200px; }
    .sign-line { border-top: 1px solid #000; margin-top: 60px; padding-top: 10px; }
    .footer { text-align: center; margin-top: 40px; font-size: 12px; color: #666; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">🎓 XYZ COLLEGE OF ENGINEERING</div>
    <div class="college">Department of Computer Science & Engineering</div>
    <div class="dept">Mobile Application Development Club (MADC)</div>
  </div>
  
  <div class="title">ON-DUTY PERMISSION FORM</div>
  
  <div class="details">
    <div class="row">
      <span class="label">Event Name:</span>
      <span class="value">${sheet.eventName}</span>
    </div>
    <div class="row">
      <span class="label">Date of Event:</span>
      <span class="value">${sheet.date}</span>
    </div>
    <div class="row">
      <span class="label">Venue:</span>
      <span class="value">Seminar Hall, Block A</span>
    </div>
    <div class="row">
      <span class="label">Organized By:</span>
      <span class="value">Mobile Application Development Club (MADC)</span>
    </div>
  </div>
  
  <table class="table">
    <tr>
      <th>S.No</th>
      <th>Student Name</th>
      <th>Roll Number</th>
      <th>Year/Section</th>
      <th>Signature</th>
    </tr>
    <tr><td>1</td><td></td><td></td><td></td><td></td></tr>
    <tr><td>2</td><td></td><td></td><td></td><td></td></tr>
    <tr><td>3</td><td></td><td></td><td></td><td></td></tr>
    <tr><td>4</td><td></td><td></td><td></td><td></td></tr>
    <tr><td>5</td><td></td><td></td><td></td><td></td></tr>
  </table>
  
  <div class="signature">
    <div class="sign-box">
      <div class="sign-line">Class Advisor</div>
    </div>
    <div class="sign-box">
      <div class="sign-line">Faculty Coordinator<br>MADC</div>
    </div>
    <div class="sign-box">
      <div class="sign-line">HOD<br>CSE Department</div>
    </div>
  </div>
  
  <div class="footer">
    <p>This is a computer generated document. For official use only.</p>
    <p>Mobile Application Development Club | XYZ College of Engineering</p>
  </div>
</body>
</html>
    `;
  };

  // Generate and download sample PDF
  const handleDownload = async (sheet) => {
    setDownloading(sheet.id);
    
    // Simulate download delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create sample PDF content
    const pdfContent = generateSamplePDF(sheet);
    
    // Create blob and download
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = sheet.fileName.replace('.pdf', '.html');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setDownloading(null);
  };

  return (
    <section className="odsheet section" id="odsheet">
      <motion.h2 
        className="section-title" 
        data-aos="fade-up"
      >
        OD Sheet Download
      </motion.h2>
      
      <motion.p 
        className="section-subtitle" 
        data-aos="fade-up"
      >
        Download On-Duty sheets for event participation
      </motion.p>

      {/* Search and Filter */}
      <motion.div 
        className="od-controls"
        data-aos="fade-up"
      >
        <div className="od-search">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="od-filter">
          <FaFilter className="filter-icon" />
          <select 
            value={filterMonth} 
            onChange={(e) => setFilterMonth(e.target.value)}
          >
            {months.map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

    
      {/* OD Sheets Grid */}
      <div className="od-grid">
        {filteredSheets.map((sheet, index) => (
          <motion.div
            key={sheet.id}
            className={`od-card ${sheet.status}`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Card Header */}
            <div className="od-card-header">
              <div className="od-file-icon">
                <FaFilePdf />
              </div>
              {sheet.status === 'available' && (
                <span className="od-status available">
                  <FaCheckCircle /> Available
                </span>
              )}
              {sheet.status === 'upcoming' && (
                <span className="od-status upcoming">
                  Coming Soon
                </span>
              )}
            </div>

            {/* Card Body */}
            <div className="od-card-body">
              <h3 className="od-event-name">{sheet.eventName}</h3>
              
              <div className="od-meta">
                <div className="od-meta-item">
                  <FaCalendarAlt />
                  <span>{sheet.date}</span>
                </div>
                <div className="od-meta-item">
                  <FaUsers />
                  <span>{sheet.participants} Participants</span>
                </div>
              </div>
              
              <p className="od-filename">{sheet.fileName}</p>
            </div>

            {/* Card Footer */}
            <div className="od-card-footer">
              {sheet.status === 'available' ? (
                <>
                  <button 
                    className="od-preview-btn"
                    onClick={() => setPreviewSheet(sheet)}
                  >
                    <FaEye /> Preview
                  </button>
                  <button 
                    className={`od-download-btn ${downloading === sheet.id ? 'downloading' : ''}`}
                    onClick={() => handleDownload(sheet)}
                    disabled={downloading === sheet.id}
                  >
                    {downloading === sheet.id ? (
                      <>
                        <div className="btn-spinner"></div>
                        Downloading...
                      </>
                    ) : (
                      <>
                        <FaDownload /> Download
                      </>
                    )}
                  </button>
                </>
              ) : (
                <button className="od-download-btn disabled" disabled>
                  Not Available Yet
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* No Results */}
      {filteredSheets.length === 0 && (
        <motion.div 
          className="od-no-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <FaFileAlt />
          <p>No OD sheets found matching your criteria</p>
          <button onClick={() => { setSearchTerm(''); setFilterMonth('all'); }}>
            Clear Filters
          </button>
        </motion.div>
      )}

      {/* Bulk Download */}
      <motion.div 
        className="od-bulk-download"
        data-aos="fade-up"
      >
        <button className="bulk-btn">
          <FaDownload /> Download All Available Sheets
        </button>
      </motion.div>

      {/* Preview Modal */}
      {previewSheet && (
        <motion.div 
          className="od-preview-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="preview-backdrop" onClick={() => setPreviewSheet(null)} />
          <motion.div 
            className="preview-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="preview-header">
              <h3>{previewSheet.eventName}</h3>
              <button onClick={() => setPreviewSheet(null)}>
                <FaTimes />
              </button>
            </div>
            <div className="preview-body">
              <div className="preview-document">
                <div className="doc-header">
                  <h4>🎓 XYZ COLLEGE OF ENGINEERING</h4>
                  <p>Department of Computer Science & Engineering</p>
                  <p>Mobile Application Development Club (MADC)</p>
                </div>
                <h5>ON-DUTY PERMISSION FORM</h5>
                <div className="doc-details">
                  <p><strong>Event:</strong> {previewSheet.eventName}</p>
                  <p><strong>Date:</strong> {previewSheet.date}</p>
                  <p><strong>Venue:</strong> Seminar Hall, Block A</p>
                </div>
                <table className="doc-table">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Year/Sec</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1,2,3,4,5].map(i => (
                      <tr key={i}>
                        <td>{i}</td>
                        <td></td>
                        <td></td>
                        <td></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="preview-footer">
              <button 
                className="preview-download-btn"
                onClick={() => {
                  handleDownload(previewSheet);
                  setPreviewSheet(null);
                }}
              >
                <FaDownload /> Download This Sheet
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default ODSheet;