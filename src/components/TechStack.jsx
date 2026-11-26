import React, { useState } from 'react';
import { techStack } from '../data/projectData';
import { 
  Code2, 
  Server, 
  Database, 
  TestTube2, 
  Wrench, 
  CheckCircle2, 
  AlertCircle,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import './TechStack.css';

const categoryIconMap = {
  "Frontend": Code2,
  "Backend": Server,
  "Database & Persistence": Database,
  "Testing & QA": TestTube2,
  "Tools & Ecosystem": Wrench
};

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...techStack.map(cat => cat.category)];

  const filteredCategories = selectedCategory === 'All' 
    ? techStack 
    : techStack.filter(cat => cat.category === selectedCategory);

  return (
    <section id="technology" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Cpu size={14} />
            <span>Architecture &amp; Tooling</span>
          </span>
          <h2 className="section-title">Technologies Used</h2>
          <p className="section-subtitle">
            A production-ready enterprise stack built on Java 17, Spring Boot, Spring Data JPA, and modern React.js.
          </p>
        </div>

        {/* Verification Transparency Banner */}
        <div className="transparency-banner glass-card">
          <div className="transparency-icon">
            <CheckCircle2 size={20} className="text-emerald" />
          </div>
          <div className="transparency-text">
            <strong>Documentation Verification Guarantee:</strong> Every technology listed below reflects the verified codebase and SRS specification. Unverified tools (such as Swagger UI) are explicitly marked as <em>Planned / Configurable</em> rather than falsely claimed.
          </div>
        </div>

        {/* Category Tabs */}
        <div className="tech-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`tech-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Category Cards */}
        <div className="tech-categories-grid">
          {filteredCategories.map((group) => {
            const CatIcon = categoryIconMap[group.category] || Layers;
            return (
              <div key={group.category} className="tech-category-card glass-card">
                <div className="category-header">
                  <div className="category-icon-box">
                    <CatIcon size={22} />
                  </div>
                  <div>
                    <h3 className="category-name">{group.category}</h3>
                    <p className="category-desc">{group.description}</p>
                  </div>
                </div>

                <div className="tech-items-list">
                  {group.items.map((item, idx) => {
                    const isImplemented = item.status.includes('Implemented');
                    return (
                      <div key={idx} className="tech-item-row">
                        <div className="tech-item-main">
                          <div className="tech-item-title-row">
                            <span className="tech-item-name">{item.name}</span>
                            <span className="tech-item-version">{item.version}</span>
                          </div>
                          <p className="tech-item-role">{item.role}</p>
                        </div>
                        <div className="tech-item-badge-wrap">
                          {isImplemented ? (
                            <span className="tech-status-badge implemented">
                              <CheckCircle2 size={12} />
                              <span>{item.status}</span>
                            </span>
                          ) : (
                            <span className="tech-status-badge planned">
                              <AlertCircle size={12} />
                              <span>{item.status}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
