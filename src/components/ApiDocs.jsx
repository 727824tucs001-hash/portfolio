import React, { useState } from 'react';
import { implementedEndpoints, plannedEndpoints } from '../data/projectData';
import { 
  FileCode, 
  Copy, 
  Check, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp,
  Layers,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import './ApiDocs.css';

export default function ApiDocs() {
  const [activeTab, setActiveTab] = useState('implemented'); // 'implemented' or 'planned'
  const [activeEndpointId, setActiveEndpointId] = useState('add-tutor');
  const [selectedResponseCode, setSelectedResponseCode] = useState(200);
  const [copiedKey, setCopiedKey] = useState(null);

  const currentEndpoint = implementedEndpoints.find(e => e.id === activeEndpointId) || implementedEndpoints[0];

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(typeof text === 'string' ? text : JSON.stringify(text, null, 2));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section id="api-documentation" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <BookOpen size={14} />
            <span>Developer Reference</span>
          </span>
          <h2 className="section-title">REST API Documentation</h2>
          <p className="section-subtitle">
            Interactive specification of tested endpoints and future API surfaces, conforming to standard REST conventions and JSON contracts.
          </p>
        </div>

        {/* Mode Toggle: Implemented vs Planned */}
        <div className="api-scope-tabs">
          <button
            onClick={() => setActiveTab('implemented')}
            className={`api-scope-btn ${activeTab === 'implemented' ? 'active' : ''}`}
          >
            <CheckCircle2 size={16} />
            <span>Implemented &amp; Tested APIs (2)</span>
          </button>
          <button
            onClick={() => setActiveTab('planned')}
            className={`api-scope-btn ${activeTab === 'planned' ? 'active' : ''}`}
          >
            <Layers size={16} />
            <span>Planned Extended APIs (11)</span>
          </button>
        </div>

        {activeTab === 'implemented' ? (
          /* Implemented Endpoints Documentation UI */
          <div className="api-doc-card glass-card">
            {/* Endpoint Nav Tabs */}
            <div className="endpoint-selector-tabs">
              {implementedEndpoints.map((ep) => (
                <button
                  key={ep.id}
                  onClick={() => {
                    setActiveEndpointId(ep.id);
                    setSelectedResponseCode(200);
                  }}
                  className={`endpoint-tab-btn ${activeEndpointId === ep.id ? 'active' : ''}`}
                >
                  <span className={`method-badge method-${ep.method.toLowerCase()}`}>
                    {ep.method}
                  </span>
                  <span className="endpoint-tab-path">{ep.path}</span>
                  <span className="tested-check">✓ Tested</span>
                </button>
              ))}
            </div>

            {/* Active Endpoint Documentation Body */}
            <div className="endpoint-details-grid">
              {/* Left Column: Metadata & Request */}
              <div className="endpoint-left-col">
                <div className="endpoint-title-row">
                  <div className="endpoint-badge-cluster">
                    <span className={`method-pill method-${currentEndpoint.method.toLowerCase()}`}>
                      {currentEndpoint.method}
                    </span>
                    <span className="endpoint-path-badge">{currentEndpoint.path}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(currentEndpoint.path, 'path')}
                    className="copy-btn"
                    title="Copy endpoint path"
                  >
                    {copiedKey === 'path' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey === 'path' ? 'Copied' : 'Copy Path'}</span>
                  </button>
                </div>

                <h3 className="endpoint-headline">{currentEndpoint.title}</h3>
                <p className="endpoint-description">{currentEndpoint.description}</p>

                {/* Request Headers */}
                <div className="spec-block">
                  <h4 className="spec-title">Request Headers</h4>
                  <div className="headers-table">
                    {Object.entries(currentEndpoint.requestHeaders).map(([k, v]) => (
                      <div key={k} className="header-row">
                        <span className="header-key">{k}</span>
                        <span className="header-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Request Body (if applicable) */}
                {currentEndpoint.requestBody && (
                  <div className="spec-block">
                    <div className="spec-title-with-copy">
                      <h4 className="spec-title">Request Body Example (application/json)</h4>
                      <button
                        onClick={() => handleCopy(currentEndpoint.requestBody, 'req-body')}
                        className="copy-btn mini"
                      >
                        {copiedKey === 'req-body' ? <Check size={13} /> : <Copy size={13} />}
                        <span>Copy JSON</span>
                      </button>
                    </div>
                    <pre className="code-block compact">
                      <code>{JSON.stringify(currentEndpoint.requestBody, null, 2)}</code>
                    </pre>
                  </div>
                )}

                {/* cURL Snippet */}
                <div className="spec-block">
                  <div className="spec-title-with-copy">
                    <h4 className="spec-title">cURL Command</h4>
                    <button
                      onClick={() => handleCopy(currentEndpoint.curlSnippet, 'curl')}
                      className="copy-btn mini"
                    >
                      {copiedKey === 'curl' ? <Check size={13} /> : <Copy size={13} />}
                      <span>Copy cURL</span>
                    </button>
                  </div>
                  <pre className="code-block compact">
                    <code>{currentEndpoint.curlSnippet}</code>
                  </pre>
                </div>
              </div>

              {/* Right Column: Response Simulator */}
              <div className="endpoint-right-col">
                <div className="response-pane">
                  <div className="response-pane-header">
                    <span className="response-pane-title">Response Schema &amp; Status</span>
                    {/* Status Code Picker */}
                    <div className="status-code-tabs">
                      <button
                        onClick={() => setSelectedResponseCode(200)}
                        className={`status-btn status-200 ${selectedResponseCode === 200 ? 'active' : ''}`}
                      >
                        200 OK
                      </button>
                      {currentEndpoint.errorResponse && (
                        <button
                          onClick={() => setSelectedResponseCode(400)}
                          className={`status-btn status-400 ${selectedResponseCode === 400 ? 'active' : ''}`}
                        >
                          400 Bad Request
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="response-pane-body">
                    {selectedResponseCode === 200 ? (
                      <div className="response-content">
                        <div className="response-meta-row">
                          <span className="status-indicator-badge success">
                            HTTP 200 OK
                          </span>
                          <span className="content-type-badge">Content-Type: application/json</span>
                          <button
                            onClick={() => handleCopy(currentEndpoint.successResponse.body, 'res-200')}
                            className="copy-btn mini"
                          >
                            {copiedKey === 'res-200' ? <Check size={13} /> : <Copy size={13} />}
                            <span>Copy Body</span>
                          </button>
                        </div>
                        <pre className="code-block response-code">
                          <code>{JSON.stringify(currentEndpoint.successResponse.body, null, 2)}</code>
                        </pre>
                        <p className="response-note">
                          Returned upon valid validation and successful persistence in MySQL via Spring Data JPA.
                        </p>
                      </div>
                    ) : (
                      <div className="response-content">
                        <div className="response-meta-row">
                          <span className="status-indicator-badge error">
                            HTTP 400 Bad Request
                          </span>
                          <span className="content-type-badge">Content-Type: text/plain</span>
                          <button
                            onClick={() => handleCopy(currentEndpoint.errorResponse.body, 'res-400')}
                            className="copy-btn mini"
                          >
                            {copiedKey === 'res-400' ? <Check size={13} /> : <Copy size={13} />}
                            <span>Copy Text</span>
                          </button>
                        </div>
                        <pre className="code-block response-code error-text-block">
                          <code>"{currentEndpoint.errorResponse.body}"</code>
                        </pre>
                        <p className="response-note error">
                          Triggered when <code>tutor.getExperience() &lt; 0</code>. Handled centrally by <code>@ExceptionHandler(InvalidExperienceException.class)</code>.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Planned Endpoints Accordion / Grid */
          <div className="planned-endpoints-wrapper animate-fade-in">
            <div className="planned-disclaimer glass-card">
              <span className="disclaimer-tag">SRS Architectural Scope</span>
              <p>
                The following endpoints are specified in the Tutor Application System SRS (Sections 8.2 to 8.5) as the planned full API surface. They represent upcoming modular expansions such as authentication, application lifecycle approvals, and audit reporting.
              </p>
            </div>

            <div className="planned-groups-grid">
              {plannedEndpoints.map((group, gIdx) => (
                <div key={gIdx} className="planned-group-card glass-card">
                  <h3 className="planned-group-title">{group.category}</h3>
                  <div className="planned-endpoints-list">
                    {group.endpoints.map((ep, eIdx) => (
                      <div key={eIdx} className="planned-endpoint-item">
                        <div className="planned-endpoint-top">
                          <span className={`method-pill method-${ep.method.toLowerCase()} mini`}>
                            {ep.method}
                          </span>
                          <code className="planned-path">{ep.path}</code>
                          <span className="badge badge-planned">Planned Scope</span>
                        </div>
                        <p className="planned-desc">{ep.desc}</p>
                      </div>
                    ))}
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
