import React from 'react';
import { projectOverview } from '../data/projectData';
import { 
  FileSpreadsheet, 
  DatabaseZap, 
  GitPullRequestDraft, 
  AlertOctagon, 
  SearchX, 
  Target, 
  CheckCircle, 
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import './ProjectOverview.css';

const problemIconMap = {
  FileSpreadsheet: FileSpreadsheet,
  DatabaseZap: DatabaseZap,
  GitPullRequestDraft: GitPullRequestDraft,
  AlertOctagon: AlertOctagon,
  SearchX: SearchX
};

export default function ProjectOverview() {
  return (
    <section id="overview" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Lightbulb size={14} />
            <span>Problem Domain &amp; Goals</span>
          </span>
          <h2 className="section-title">{projectOverview.heading}</h2>
          <p className="section-subtitle">
            {projectOverview.description}
          </p>
        </div>

        {/* Problem Statement Callout Banner */}
        <div className="problem-statement-card glass-card">
          <div className="problem-statement-header">
            <div className="problem-badge">
              <AlertCircle size={16} />
              <span>The Industry Problem Statement (SRS Section 1)</span>
            </div>
          </div>
          <blockquote className="problem-quote">
            "{projectOverview.problemStatement}"
          </blockquote>
          <p className="problem-context">
            Existing general-purpose job portals lack specialized qualification workflows and server-enforced experience verification for educational standards. The Tutor Application System addresses this gap with structured backend validation and REST APIs.
          </p>
        </div>

        {/* 5 Problem Cards */}
        <div className="problems-grid">
          {projectOverview.problems.map((prob, idx) => {
            const IconComp = problemIconMap[prob.icon] || AlertOctagon;
            return (
              <div key={prob.id} className="problem-card glass-card">
                <div className="problem-card-top">
                  <div className="problem-icon-box">
                    <IconComp size={22} />
                  </div>
                  <span className="problem-index">Challenge #0{idx + 1}</span>
                </div>
                <h4 className="problem-title">{prob.title}</h4>
                <p className="problem-desc">{prob.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 6 Key Project Objectives */}
        <div className="objectives-wrapper">
          <div className="objectives-header">
            <span className="objectives-tag">
              <Target size={15} />
              <span>Core Project Objectives</span>
            </span>
            <h3 className="objectives-title">Designed to Meet Six Critical Educational Demands</h3>
          </div>

          <div className="objectives-grid">
            {projectOverview.objectives.map((obj, i) => (
              <div key={i} className="objective-card">
                <div className="objective-icon-wrap">
                  <CheckCircle size={18} className="objective-check" />
                </div>
                <div>
                  <h4 className="objective-item-title">{obj.title}</h4>
                  <p className="objective-item-detail">{obj.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
