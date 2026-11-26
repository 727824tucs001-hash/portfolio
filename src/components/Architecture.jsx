import React, { useState } from 'react';
import { architectureLayers } from '../data/projectData';
import { 
  Network, 
  User, 
  Monitor, 
  Send, 
  Cpu, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  ArrowLeft, 
  Code2, 
  Copy, 
  Check,
  Layers,
  ArrowDown,
  ArrowUp
} from 'lucide-react';
import './Architecture.css';

export default function Architecture() {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState(2); // default to Controller
  const [copied, setCopied] = useState(false);

  const activeLayer = architectureLayers[selectedLayerIndex];

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const flowNodes = [
    { title: "Client User", sub: "Web Browser", icon: User, color: "text-blue", bg: "bg-blue-light" },
    { title: "React.js Frontend", sub: "Components & State", icon: Monitor, color: "text-cyan", bg: "bg-cyan-light" },
    { title: "REST API Request", sub: "JSON via HTTP / CORS", icon: Send, color: "text-amber", bg: "bg-amber-light" },
    { title: "Spring Boot Controller", sub: "TutorController", icon: Cpu, color: "text-purple", bg: "bg-purple-light" },
    { title: "Tutor Service", sub: "Validation & Logic", icon: ShieldCheck, color: "text-emerald", bg: "bg-emerald-light" },
    { title: "Tutor Repository", sub: "Spring Data JPA", icon: Layers, color: "text-indigo", bg: "bg-indigo-light" },
    { title: "MySQL Database", sub: "InnoDB Relational Store", icon: Database, color: "text-rose", bg: "bg-rose-light" }
  ];

  return (
    <section id="architecture" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <Network size={14} />
            <span>End-to-End System Blueprint</span>
          </span>
          <h2 className="section-title">System Architecture</h2>
          <p className="section-subtitle">
            A modular multi-tier architecture featuring clean separation of concerns, strict boundary isolation, and bidirectional REST communication.
          </p>
        </div>

        {/* Visual Architecture Diagram */}
        <div className="architecture-diagram-container glass-card">
          <div className="diagram-header">
            <div className="diagram-title-row">
              <span className="diagram-indicator-dot"></span>
              <span className="diagram-heading">Interactive Request &amp; Response Architecture Flow</span>
            </div>
            <div className="diagram-legend">
              <span className="legend-item forward">
                <span className="legend-arrow">➔</span> Request Flow
              </span>
              <span className="legend-item return">
                <span className="legend-arrow">➔</span> JSON Response Flow
              </span>
            </div>
          </div>

          {/* Node Flow Track */}
          <div className="nodes-flow-track">
            {flowNodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <React.Fragment key={i}>
                  <div 
                    className={`flow-node-card ${selectedLayerIndex === Math.min(i, architectureLayers.length - 1) ? 'active' : ''}`}
                    onClick={() => setSelectedLayerIndex(Math.min(i, architectureLayers.length - 1))}
                  >
                    <div className={`node-icon-wrap ${node.bg} ${node.color}`}>
                      <Icon size={22} />
                    </div>
                    <div className="node-info">
                      <span className="node-title">{node.title}</span>
                      <span className="node-sub">{node.sub}</span>
                    </div>
                    <span className="node-step-tag">Tier 0{i + 1}</span>
                  </div>

                  {i < flowNodes.length - 1 && (
                    <div className="flow-connector">
                      <div className="flow-arrows-stacked">
                        <div className="connector-line req-line" title="Request (Forward)">
                          <ArrowRight size={14} className="conn-icon forward-icon" />
                        </div>
                        <div className="connector-line res-line" title="Response (Return)">
                          <ArrowLeft size={14} className="conn-icon return-icon" />
                        </div>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="diagram-hint">
            <span>💡 Click any tier node to inspect its specific responsibilities and Java / React implementation code.</span>
          </div>
        </div>

        {/* Detailed Layer Breakdown & Code Inspector */}
        <div className="layer-inspector-grid">
          {/* Layer Selector List */}
          <div className="layer-selector-list">
            <h3 className="inspector-list-title">Architectural Tiers</h3>
            {architectureLayers.map((layer, index) => (
              <div
                key={layer.id}
                onClick={() => setSelectedLayerIndex(index)}
                className={`layer-nav-item ${selectedLayerIndex === index ? 'active' : ''}`}
              >
                <div className="layer-nav-number">0{index + 1}</div>
                <div className="layer-nav-text">
                  <div className="layer-nav-title">{layer.title}</div>
                  <div className="layer-nav-tech">{layer.tech}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Layer Deep Dive Content Card */}
          <div className="layer-details-card glass-card">
            <div className="layer-card-top">
              <div>
                <span className="layer-tag">Tier Deep Dive</span>
                <h3 className="active-layer-title">{activeLayer.title}</h3>
                <p className="active-layer-sub">{activeLayer.subtitle}</p>
              </div>
              <div className="layer-tech-badge">
                <code>{activeLayer.tech}</code>
              </div>
            </div>

            <div className="layer-role-section">
              <h4 className="layer-role-title">Core Responsibilities &amp; Invariants</h4>
              <p className="layer-role-desc">{activeLayer.role}</p>
            </div>

            {/* Code Box */}
            <div className="layer-code-wrapper">
              <div className="code-header">
                <span className="code-file-name">Implementation Code Snippet</span>
                <button 
                  onClick={() => handleCopy(activeLayer.codeSample)} 
                  className="copy-btn"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="code-block">
                <code>{activeLayer.codeSample}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
