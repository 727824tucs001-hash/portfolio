import React from 'react';
import { projectMeta, navLinks } from '../data/projectData';
import { 
  GraduationCap, 
  ArrowUp, 
  Mail, 
  Heart,
  ExternalLink
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Footer.css';

export default function Footer() {
  const { developer } = projectMeta;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        {/* Main Footer Row */}
        <div className="footer-main-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <div className="footer-brand-icon">
                <GraduationCap size={22} />
              </div>
              <span className="footer-brand-title">Tutor Application System</span>
            </div>
            <p className="footer-brand-sub">
              A Smart and Structured Platform for Tutor Registration and Management.
            </p>
            <p className="footer-credits">
              Designed and Developed by <strong className="credit-author">{developer.name}</strong>
            </p>
            <p className="footer-college">{developer.college}</p>
          </div>

          {/* Quick Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Showcase Sections</h4>
            <div className="footer-links-grid">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="footer-link-btn"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect & Top Action */}
          <div className="footer-actions-col">
            <h4 className="footer-heading">Connect With Developer</h4>
            <div className="footer-social-row">
              <a
                href={developer.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={developer.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={`mailto:${developer.email}`}
                className="footer-social-btn"
                title="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <button onClick={scrollToTop} className="back-to-top-btn">
              <span>Back to Top</span>
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            &copy; 2026 Aadhikesavan M. All Rights Reserved.
          </p>
          <div className="footer-legal-badges">
            <span className="legal-pill">Academic Project Showcase</span>
            <span className="legal-pill">Spring Boot + React Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
