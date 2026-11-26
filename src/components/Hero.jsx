import React, { useState } from 'react';
import { projectMeta, demoTutorsList } from '../data/projectData';
import { 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  Search, 
  Plus, 
  GraduationCap, 
  Briefcase, 
  Phone, 
  BookOpen, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  Database
} from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');

  const filteredDemoTutors = demoTutorsList.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tutor.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || tutor.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow-blob blob-1"></div>
      <div className="hero-glow-blob blob-2"></div>

      <div className="container hero-container">
        {/* Left Column: Copy & Actions */}
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="hero-pill">
              <Sparkles size={14} className="pill-icon" />
              <span>Full-Stack Academic Project</span>
            </span>
            <span className="hero-pill-status">
              <CheckCircle2 size={13} />
              <span>Spring Boot + React Architecture</span>
            </span>
          </div>

          <h1 className="hero-title">
            Tutor Application <span className="gradient-text">System</span>
          </h1>

          <p className="hero-subtitle">
            {projectMeta.subtitle}
          </p>

          <p className="hero-description">
            {projectMeta.description}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <button 
              onClick={() => scrollTo('overview')} 
              className="btn btn-primary hero-btn"
            >
              <span>Explore Project</span>
              <ArrowRight size={18} />
            </button>

            <button 
              onClick={() => scrollTo('architecture')} 
              className="btn btn-secondary hero-btn"
            >
              <Layers size={18} />
              <span>View Technical Architecture</span>
            </button>
          </div>

          {/* Highlights Row */}
          <div className="hero-feature-tags">
            <div className="feature-tag-item">
              <ShieldCheck size={16} className="tag-icon text-emerald" />
              <span>Strict Server Validation</span>
            </div>
            <div className="feature-tag-item">
              <Database size={16} className="tag-icon text-blue" />
              <span>Spring Data JPA Persistence</span>
            </div>
            <div className="feature-tag-item">
              <CheckCircle2 size={16} className="tag-icon text-purple" />
              <span>MockMvc Tested Endpoints</span>
            </div>
          </div>
        </div>

        {/* Right Column: Product Dashboard Mockup */}
        <div className="hero-mockup-wrapper">
          <div className="mockup-frame glass-card">
            {/* Mockup Header Bar */}
            <div className="mockup-topbar">
              <div className="mockup-window-controls">
                <span className="window-dot dot-red"></span>
                <span className="window-dot dot-yellow"></span>
                <span className="window-dot dot-green"></span>
              </div>
              <div className="mockup-address-bar">
                <span className="lock-icon">🔒</span>
                <span>http://localhost:8081/tutor-management-console</span>
              </div>
              <div className="mockup-demo-tag">
                <span className="demo-pill">DEMO DATA</span>
              </div>
            </div>

            {/* Dashboard Inner Canvas */}
            <div className="mockup-inner">
              {/* Dashboard Subheader */}
              <div className="dashboard-header">
                <div>
                  <h3 className="dashboard-title">Tutor Management</h3>
                  <p className="dashboard-subtitle">Registered Tutors &amp; Application Management</p>
                </div>
                <div className="dashboard-header-actions">
                  <button className="dashboard-btn-add" title="Simulated UI Button">
                    <Plus size={14} />
                    <span>New Application</span>
                  </button>
                </div>
              </div>

              {/* Stat Metric Cards */}
              <div className="mockup-stats-row">
                <div className="mini-stat-card">
                  <div className="stat-label">Registered Tutors</div>
                  <div className="stat-number">24</div>
                  <div className="stat-sub">Active in Database</div>
                </div>
                <div className="mini-stat-card">
                  <div className="stat-label">Subject Coverage</div>
                  <div className="stat-number">8</div>
                  <div className="stat-sub">Core Disciplines</div>
                </div>
                <div className="mini-stat-card">
                  <div className="stat-label">Validation Rate</div>
                  <div className="stat-number">100%</div>
                  <div className="stat-sub">Non-Negative Check</div>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="mockup-filter-bar">
                <div className="mockup-search-input">
                  <Search size={14} className="search-icon" />
                  <input 
                    type="text" 
                    placeholder="Search by tutor or subject..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="mockup-subject-tabs">
                  {['All', 'Java', 'Mathematics', 'Computer Science'].map(subj => (
                    <button
                      key={subj}
                      onClick={() => setSelectedSubject(subj)}
                      className={`subj-filter-pill ${selectedSubject === subj ? 'active' : ''}`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              <div className="mockup-table-container">
                <table className="mockup-table">
                  <thead>
                    <tr>
                      <th>Tutor Details</th>
                      <th>Subject</th>
                      <th>Qualification</th>
                      <th>Experience</th>
                      <th>Phone</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDemoTutors.slice(0, 4).map((tutor) => (
                      <tr key={tutor.id}>
                        <td>
                          <div className="tutor-identity">
                            <div className="avatar-circle">
                              {tutor.name.charAt(0)}
                            </div>
                            <span className="tutor-name-text">{tutor.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className="subject-badge">{tutor.subject}</span>
                        </td>
                        <td>
                          <span className="qualification-text">{tutor.qualification}</span>
                        </td>
                        <td>
                          <span className="experience-badge">{tutor.experience} yrs</span>
                        </td>
                        <td className="phone-text">{tutor.phoneNumber}</td>
                        <td>
                          <span className="status-badge-active">
                            <span className="status-dot"></span>
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer with Demo notice */}
              <div className="mockup-footer">
                <span className="demo-disclaimer">
                  ℹ️ Visual demo data strictly for architectural presentation
                </span>
                <span className="api-badge-indicator">
                  Source: <code>GET /getAllTutors</code>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
