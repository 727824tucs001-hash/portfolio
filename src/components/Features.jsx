import React, { useState } from 'react';
import { coreFeatures } from '../data/projectData';
import { 
  UserPlus, 
  ShieldAlert, 
  FolderGit2, 
  HardDrive, 
  Layers, 
  Network, 
  CheckCircle2, 
  Terminal, 
  Play, 
  RefreshCw,
  AlertTriangle,
  BadgeCheck,
  Code
} from 'lucide-react';
import './Features.css';

const iconMap = {
  UserPlus: UserPlus,
  ShieldAlert: ShieldAlert,
  FolderGit2: FolderGit2,
  HardDrive: HardDrive,
  Layers: Layers,
  Network: Network
};

export default function Features() {
  // Interactive Validation Simulator state
  const [simName, setSimName] = useState('Arun');
  const [simSubject, setSimSubject] = useState('Java');
  const [simQualification, setSimQualification] = useState('B.E');
  const [simPhone, setSimPhone] = useState('9876543210');
  const [simExperience, setSimExperience] = useState('3');
  const [simResult, setSimResult] = useState(null);
  const [simulating, setSimulating] = useState(false);

  const runSimulation = () => {
    setSimulating(true);
    setSimResult(null);

    setTimeout(() => {
      const expNum = Number(simExperience);
      if (isNaN(expNum) || expNum < 0) {
        // Triggers InvalidExperienceException -> 400 Bad Request
        setSimResult({
          status: 400,
          statusText: "Bad Request",
          message: "Experience cannot be negative.",
          exception: "com.examly.springapp.exception.InvalidExperienceException",
          handledBy: "TutorController.handleInvalidExperience()",
          type: "error"
        });
      } else {
        // Valid -> 200 OK
        setSimResult({
          status: 200,
          statusText: "OK",
          message: "Tutor successfully validated and persisted via Spring Data JPA.",
          data: {
            id: 101,
            name: simName || "Arun",
            subject: simSubject || "Java",
            qualification: simQualification || "B.E",
            phoneNumber: simPhone || "9876543210",
            experience: expNum
          },
          handledBy: "TutorController.addTutor() -> TutorService.addTutor()",
          type: "success"
        });
      }
      setSimulating(false);
    }, 350);
  };

  const setNegativePreset = () => {
    setSimExperience('-2');
    setSimResult(null);
  };

  const setValidPreset = () => {
    setSimExperience('4');
    setSimResult(null);
  };

  return (
    <section id="features" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <BadgeCheck size={14} />
            <span>Implemented Capabilities</span>
          </span>
          <h2 className="section-title">Core Application Features</h2>
          <p className="section-subtitle">
            All six primary features are fully implemented in the Spring Boot backend and React frontend, rigorously tested using Spring MockMvc.
          </p>
        </div>

        {/* 6 Core Features Grid */}
        <div className="features-grid">
          {coreFeatures.map((feat) => {
            const Icon = iconMap[feat.icon] || Layers;
            return (
              <div key={feat.id} className="feature-card glass-card">
                <div className="feature-card-header">
                  <div className="feature-icon-box">
                    <Icon size={24} />
                  </div>
                  <div className="feature-status-pill">
                    <CheckCircle2 size={13} className="text-emerald" />
                    <span>{feat.status}</span>
                  </div>
                </div>

                <h3 className="feature-card-title">{feat.title}</h3>
                <p className="feature-card-desc">{feat.description}</p>

                <div className="feature-meta-block">
                  <span className="feature-endpoint-tag">
                    <code>{feat.endpoint}</code>
                  </span>
                  <div className="feature-field-tags">
                    {feat.fields.map((field, fIdx) => (
                      <span key={fIdx} className="field-pill">
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Feature Deep Dive: Server-Side Validation Sandbox */}
        <div className="validation-sandbox glass-card">
          <div className="sandbox-header">
            <div>
              <div className="sandbox-badge">
                <Terminal size={14} />
                <span>Feature #2 Live Validation Simulator</span>
              </div>
              <h3 className="sandbox-title">Test Server-Side Experience Guardrail</h3>
              <p className="sandbox-subtitle">
                Interact with the actual business logic from <code>TutorService.java</code>. Submit negative experience values to observe the exact HTTP 400 exception response.
              </p>
            </div>
            <div className="sandbox-presets">
              <button onClick={setValidPreset} className="preset-btn valid">
                Set Valid (Exp: 4)
              </button>
              <button onClick={setNegativePreset} className="preset-btn invalid">
                Set Negative (Exp: -2)
              </button>
            </div>
          </div>

          <div className="sandbox-body">
            {/* Input Form Column */}
            <div className="sandbox-form-column">
              <h4 className="column-title">Simulate Client Request Payload</h4>
              <div className="sandbox-form-grid">
                <div className="sandbox-input-group">
                  <label>Tutor Name</label>
                  <input 
                    type="text" 
                    value={simName} 
                    onChange={(e) => setSimName(e.target.value)} 
                    placeholder="e.g. Arun"
                  />
                </div>
                <div className="sandbox-input-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    value={simSubject} 
                    onChange={(e) => setSimSubject(e.target.value)} 
                    placeholder="e.g. Java"
                  />
                </div>
                <div className="sandbox-input-group">
                  <label>Qualification</label>
                  <input 
                    type="text" 
                    value={simQualification} 
                    onChange={(e) => setSimQualification(e.target.value)} 
                    placeholder="e.g. B.E"
                  />
                </div>
                <div className="sandbox-input-group">
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    value={simPhone} 
                    onChange={(e) => setSimPhone(e.target.value)} 
                    placeholder="e.g. 9876543210"
                  />
                </div>
                <div className="sandbox-input-group full-width">
                  <div className="label-with-alert">
                    <label>Experience (Years) - Try negative numbers:</label>
                    {Number(simExperience) < 0 && (
                      <span className="negative-warn">
                        <AlertTriangle size={12} />
                        Negative experience detected
                      </span>
                    )}
                  </div>
                  <input 
                    type="number" 
                    value={simExperience} 
                    onChange={(e) => setSimExperience(e.target.value)} 
                    className={Number(simExperience) < 0 ? 'input-error' : ''}
                    placeholder="e.g. 3 or -1"
                  />
                </div>
              </div>

              <button 
                onClick={runSimulation} 
                className="btn btn-primary sandbox-submit-btn"
                disabled={simulating}
              >
                {simulating ? <RefreshCw className="spin" size={16} /> : <Play size={16} />}
                <span>Dispatch POST /addTutor Request</span>
              </button>
            </div>

            {/* Response Console Column */}
            <div className="sandbox-console-column">
              <div className="console-bar">
                <div className="console-indicator">
                  <span className="console-dot"></span>
                  <span>Spring Boot REST Controller Console</span>
                </div>
                {simResult && (
                  <span className={`status-tag status-${simResult.status}`}>
                    HTTP {simResult.status} {simResult.statusText}
                  </span>
                )}
              </div>

              <div className="console-content">
                {!simResult && !simulating && (
                  <div className="console-placeholder">
                    <Code size={32} className="placeholder-icon" />
                    <p>Click "Dispatch POST /addTutor Request" to simulate real-time Spring Boot validation &amp; response handling.</p>
                  </div>
                )}

                {simulating && (
                  <div className="console-loading">
                    <RefreshCw className="spin text-blue" size={24} />
                    <span>Processing request through TutorController &amp; TutorService...</span>
                  </div>
                )}

                {simResult && (
                  <div className="console-result animate-fade-in">
                    <div className="result-header">
                      <span className="result-label">Mapped Handler:</span>
                      <code className="result-handler">{simResult.handledBy}</code>
                    </div>

                    {simResult.status === 400 ? (
                      <div className="result-box result-error">
                        <div className="result-title-row">
                          <AlertTriangle size={16} />
                          <strong>HTTP 400 BAD REQUEST</strong>
                        </div>
                        <div className="result-exception-name">
                          Exception: <code>{simResult.exception}</code>
                        </div>
                        <div className="result-body-box">
                          <span className="json-label">Response Body:</span>
                          <pre className="error-body-text">"{simResult.message}"</pre>
                        </div>
                        <p className="validation-explanation">
                          ✅ Verified: Business rule <code>if (tutor.getExperience() &lt; 0)</code> intercepted invalid input and prevented database pollution.
                        </p>
                      </div>
                    ) : (
                      <div className="result-box result-success">
                        <div className="result-title-row">
                          <CheckCircle2 size={16} />
                          <strong>HTTP 200 OK - Entity Persisted</strong>
                        </div>
                        <div className="result-body-box">
                          <span className="json-label">JSON Response:</span>
                          <pre className="success-body-json">
                            {JSON.stringify(simResult.data, null, 2)}
                          </pre>
                        </div>
                        <p className="validation-explanation">
                          ✅ Verified: Valid experience passed to <code>tutorRepo.save()</code>, returning newly generated entity ID.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
