import React, { useState } from 'react';
import { futureRoadmap, rbacMatrix } from '../data/projectData';
import { 
  Compass, 
  ShieldCheck, 
  UserCheck, 
  Bell, 
  FileCheck, 
  BarChart3, 
  Lock, 
  Check, 
  X,
  Sparkles,
  Layers
} from 'lucide-react';
import './FutureScope.css';

export default function FutureScope() {
  const [activeTab, setActiveTab] = useState('features'); // 'features' or 'rbac'

  return (
    <section id="future-scope" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Compass size={14} />
            <span>Product Roadmap &amp; Evolution</span>
          </span>
          <h2 className="section-title">Future Enhancements</h2>
          <p className="section-subtitle">
            Strategic expansions specified in the Tutor Application System SRS for enterprise-scale institutional deployments.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="scope-tabs-nav">
          <button
            onClick={() => setActiveTab('features')}
            className={`scope-nav-btn ${activeTab === 'features' ? 'active' : ''}`}
          >
            <Sparkles size={16} />
            <span>Planned Capabilities &amp; Roadmap (8 Pillars)</span>
          </button>
          <button
            onClick={() => setActiveTab('rbac')}
            className={`scope-nav-btn ${activeTab === 'rbac' ? 'active' : ''}`}
          >
            <UserCheck size={16} />
            <span>RBAC Authorization Matrix (SRS Section 6)</span>
          </button>
        </div>

        {activeTab === 'features' ? (
          /* Roadmap Cards Grid */
          <div className="roadmap-grid animate-fade-in">
            {futureRoadmap.map((feat, index) => (
              <div key={index} className="roadmap-card glass-card">
                <div className="roadmap-card-top">
                  <span className="roadmap-tag">{feat.tag}</span>
                  <span className="badge badge-planned">Planned Scope</span>
                </div>
                <h3 className="roadmap-title">{feat.title}</h3>
                <p className="roadmap-desc">{feat.desc}</p>
                <div className="roadmap-card-footer">
                  <span className="roadmap-status-dot"></span>
                  <span className="roadmap-status-text">Future Release Target</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* RBAC Matrix Table View */
          <div className="rbac-matrix-card glass-card animate-fade-in">
            <div className="rbac-card-header">
              <div>
                <h3 className="rbac-title">Role-Based Access Control (RBAC) Matrix</h3>
                <p className="rbac-subtitle">
                  Granular permission model across Guest, Tutor/Applicant, Education Manager, and System Administrator roles.
                </p>
              </div>
              <span className="badge badge-planned">Planned Architecture</span>
            </div>

            <div className="rbac-table-container">
              <table className="rbac-table">
                <thead>
                  <tr>
                    <th>Feature / Action</th>
                    <th className="role-col">Guest</th>
                    <th className="role-col">Tutor / Applicant</th>
                    <th className="role-col">Education Manager</th>
                    <th className="role-col admin-col">System Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {rbacMatrix.map((row, idx) => (
                    <tr key={idx}>
                      <td className="feature-action-cell">{row.feature}</td>
                      <td className="role-cell">
                        {renderPermission(row.guest)}
                      </td>
                      <td className="role-cell">
                        {renderPermission(row.tutor)}
                      </td>
                      <td className="role-cell">
                        {renderPermission(row.manager)}
                      </td>
                      <td className="role-cell admin-cell">
                        {renderPermission(row.admin)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function renderPermission(val) {
  if (val === true) {
    return <span className="perm-badge perm-yes"><Check size={14} /> Full Access</span>;
  }
  if (val === false) {
    return <span className="perm-badge perm-no"><X size={14} /> Restricted</span>;
  }
  return <span className="perm-badge perm-scoped">{val}</span>;
}
