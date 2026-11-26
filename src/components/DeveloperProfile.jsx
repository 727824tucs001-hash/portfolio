import React from 'react';
import { projectMeta } from '../data/projectData';
import { 
  User, 
  Mail, 
  GraduationCap, 
  MapPin, 
  Send, 
  Code2, 
  Sparkles, 
  ExternalLink, 
  BookOpen 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './DeveloperProfile.css';

export default function DeveloperProfile() {
  const { developer } = projectMeta;

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <User size={14} />
            <span>Author &amp; Engineering Lead</span>
          </span>
          <h2 className="section-title">Project Developer</h2>
          <p className="section-subtitle">
            Designed and engineered by Aadhikesavan M as part of the academic curriculum at Sri Krishna College of Technology.
          </p>
        </div>

        {/* Developer Profile Card */}
        <div className="dev-card glass-card">
          <div className="dev-card-grid">
            {/* Left Column: Avatar & Meta */}
            <div className="dev-left-col">
              <div className="dev-avatar-wrapper">
                <div className="dev-avatar-circle">
                  <span>AM</span>
                </div>
                <div className="dev-status-badge">
                  <span className="status-indicator-green"></span>
                  <span>Available for Technical Roles</span>
                </div>
              </div>

              <h3 className="dev-name">{developer.name}</h3>
              <p className="dev-role-title">{developer.role}</p>

              <div className="dev-meta-list">
                <div className="dev-meta-item">
                  <GraduationCap size={16} className="dev-meta-icon" />
                  <span>{developer.college}</span>
                </div>
                <div className="dev-meta-item">
                  <BookOpen size={16} className="dev-meta-icon" />
                  <span>{developer.degree} ({developer.batch})</span>
                </div>
                <div className="dev-meta-item">
                  <MapPin size={16} className="dev-meta-icon" />
                  <span>Coimbatore, Tamil Nadu, India</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="dev-social-actions">
                <a
                  href={`mailto:${developer.email}`}
                  className="dev-social-btn email"
                  title="Send Email"
                >
                  <Mail size={18} />
                  <span>{developer.email}</span>
                </a>
                <div className="social-links-row">
                  <a
                    href={developer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-social-icon-btn linkedin"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                  <a
                    href={developer.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-social-icon-btn github"
                    title="GitHub Profile"
                  >
                    <GithubIcon size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Technical Domains & Project Context */}
            <div className="dev-right-col">
              <div className="dev-bio-section">
                <h4 className="dev-bio-title">Academic &amp; Engineering Focus</h4>
                <p className="dev-bio-text">
                  Passionate about crafting scalable, clean-architecture enterprise applications with Java, Spring Boot, and modern React.js. The Tutor Application System demonstrates core competencies in REST API design, server-side data validation, database persistence via Spring Data JPA, and automated integration testing with MockMvc.
                </p>
              </div>

              <div className="dev-competencies-section">
                <h4 className="dev-bio-title">Core Competencies Demonstrated</h4>
                <div className="dev-skill-chips">
                  <span className="skill-chip">Java 17 &amp; OOP Design</span>
                  <span className="skill-chip">Spring Boot Microservices</span>
                  <span className="skill-chip">Spring Data JPA &amp; Hibernate</span>
                  <span className="skill-chip">RESTful Web Services</span>
                  <span className="skill-chip">Server-Side Exception Handling</span>
                  <span className="skill-chip">JUnit 5 &amp; Spring MockMvc</span>
                  <span className="skill-chip">React.js &amp; Component State</span>
                  <span className="skill-chip">Relational Schema (MySQL)</span>
                  <span className="skill-chip">CORS &amp; Cross-Origin APIs</span>
                </div>
              </div>

              {/* Quick Connect CTA Box */}
              <div className="dev-connect-box">
                <div className="connect-text-group">
                  <Sparkles size={20} className="text-blue" />
                  <div>
                    <h5 className="connect-head">Have questions about the technical implementation?</h5>
                    <p className="connect-sub">Feel free to reach out directly via email or LinkedIn for technical discussions, code walkthroughs, or recruitment opportunities.</p>
                  </div>
                </div>
                <a
                  href={`mailto:${developer.email}?subject=Inquiry%20Regarding%20Tutor%20Application%20System`}
                  className="btn btn-primary connect-cta-btn"
                >
                  <Send size={16} />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
