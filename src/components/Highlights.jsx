import React from 'react';
import { projectHighlights } from '../data/projectData';
import { 
  Layers, 
  Network, 
  ShieldAlert, 
  Database, 
  FolderKanban, 
  CheckCheck,
  Award
} from 'lucide-react';
import './Highlights.css';

const highlightIcons = {
  Layers: Layers,
  Network: Network,
  ShieldAlert: ShieldAlert,
  Database: Database,
  FolderKanban: FolderKanban,
  CheckCheck: CheckCheck
};

export default function Highlights() {
  return (
    <section className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Award size={14} />
            <span>Engineering Excellence</span>
          </span>
          <h2 className="section-title">Key Project Highlights</h2>
          <p className="section-subtitle">
            Core architectural principles and design patterns applied in building the Tutor Application System.
          </p>
        </div>

        {/* Highlights Cards */}
        <div className="highlights-grid">
          {projectHighlights.map((hl, index) => {
            const Icon = highlightIcons[hl.icon] || Layers;
            return (
              <div key={index} className="highlight-card glass-card">
                <div className="highlight-icon-box">
                  <Icon size={24} />
                </div>
                <h3 className="highlight-card-title">{hl.title}</h3>
                <p className="highlight-card-desc">{hl.description}</p>
                <div className="highlight-card-accent"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
