import React, { useState } from 'react';
import { databaseStructure } from '../data/projectData';
import { 
  Database, 
  Key, 
  Table, 
  GitFork, 
  Layers, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import './DatabaseDesign.css';

export default function DatabaseDesign() {
  const [activeTab, setActiveTab] = useState('core'); // 'core' or 'extended'

  const { coreEntity, extendedEntities } = databaseStructure;

  return (
    <section id="database" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Database size={14} />
            <span>Relational Schema &amp; Entities</span>
          </span>
          <h2 className="section-title">Database Structure</h2>
          <p className="section-subtitle">
            Engineered with Spring Data JPA and Hibernate ORM, bridging Java domain models to MySQL relational tables.
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="db-toggle-tabs">
          <button
            onClick={() => setActiveTab('core')}
            className={`db-tab-btn ${activeTab === 'core' ? 'active' : ''}`}
          >
            <Table size={16} />
            <span>Core Persisted Entity: Tutor (Implemented)</span>
          </button>
          <button
            onClick={() => setActiveTab('extended')}
            className={`db-tab-btn ${activeTab === 'extended' ? 'active' : ''}`}
          >
            <GitFork size={16} />
            <span>Proposed Extended Schema (6 Entities)</span>
          </button>
        </div>

        {activeTab === 'core' ? (
          /* Core Implemented Entity View */
          <div className="core-db-view animate-fade-in">
            {/* Explanation Card */}
            <div className="db-overview-banner glass-card">
              <div className="db-banner-left">
                <span className="db-status-pill">
                  <CheckCircle2 size={13} />
                  <span>Production JPA Entity</span>
                </span>
                <h3 className="db-banner-title">Entity: <code>Tutor</code> &amp; Table: <code>tutor</code></h3>
                <p className="db-banner-text">
                  "{coreEntity.description}"
                </p>
              </div>
              <div className="db-banner-stats">
                <div className="db-stat-pill">
                  <span className="stat-t">Storage Engine</span>
                  <span className="stat-v">MySQL InnoDB</span>
                </div>
                <div className="db-stat-pill">
                  <span className="stat-t">ORM Provider</span>
                  <span className="stat-v">Hibernate 5.x/6.x</span>
                </div>
                <div className="db-stat-pill">
                  <span className="stat-t">Primary Key Strategy</span>
                  <span className="stat-v">GenerationType.IDENTITY</span>
                </div>
              </div>
            </div>

            {/* Core Table Visual Representation */}
            <div className="table-visual-card glass-card">
              <div className="table-visual-header">
                <div className="table-name-badge">
                  <Table size={16} />
                  <span>SQL TABLE: `tutor`</span>
                </div>
                <span className="col-count-badge">6 Schema Columns</span>
              </div>

              <div className="schema-table-responsive">
                <table className="schema-table">
                  <thead>
                    <tr>
                      <th>Column Name</th>
                      <th>Java Field</th>
                      <th>SQL Type</th>
                      <th>Key / Constraint</th>
                      <th>Field Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coreEntity.columns.map((col) => (
                      <tr key={col.name} className={col.name === 'id' ? 'primary-row' : ''}>
                        <td>
                          <div className="column-identifier">
                            {col.name === 'id' && <Key size={14} className="key-icon" />}
                            <span className="col-name-text">{col.name}</span>
                          </div>
                        </td>
                        <td>
                          <code className="java-type-code">{col.type}</code>
                        </td>
                        <td>
                          <code className="sql-type-code">{col.dbType}</code>
                        </td>
                        <td>
                          <span className={`constraint-pill ${col.name === 'id' ? 'pk-pill' : ''}`}>
                            {col.constraints}
                          </span>
                        </td>
                        <td className="col-desc-cell">{col.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Extended Proposed Schema View */
          <div className="extended-db-view animate-fade-in">
            <div className="extended-disclaimer glass-card">
              <span className="extended-scope-tag">Architectural Roadmap (SRS Section 7)</span>
              <p>
                The extended platform model links the core <code>Tutor</code> record (1:1 with User) to institutional workflow entities including User accounts, Applications, Qualifications, Documents, Reviews, Certifications, and Notifications.
              </p>
            </div>

            <div className="extended-entities-grid">
              {extendedEntities.map((ent) => (
                <div key={ent.name} className="extended-entity-card glass-card">
                  <div className="extended-card-top">
                    <div className="extended-title-cluster">
                      <span className="table-symbol">#</span>
                      <h4 className="extended-entity-name">{ent.name}</h4>
                    </div>
                    <span className="badge badge-planned">Proposed</span>
                  </div>
                  <p className="extended-entity-role">{ent.role}</p>

                  <div className="extended-columns-list">
                    <span className="col-header-label">Model Fields:</span>
                    <div className="columns-badges">
                      {ent.fields.map((f, i) => (
                        <span key={i} className="field-tag">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
