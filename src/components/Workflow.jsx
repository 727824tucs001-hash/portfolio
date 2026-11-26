import React, { useState } from 'react';
import { workflowSteps } from '../data/projectData';
import { 
  FileEdit, 
  Send, 
  Cpu, 
  ShieldCheck, 
  Database, 
  CheckCircle2, 
  ListOrdered,
  ArrowRight,
  GitBranch,
  Workflow as WorkflowIcon,
  ChevronRight
} from 'lucide-react';
import './Workflow.css';

const stepIconMap = {
  FileEdit: FileEdit,
  Send: Send,
  Cpu: Cpu,
  ShieldCheck: ShieldCheck,
  Database: Database,
  CheckCircle2: CheckCircle2,
  ListOrdered: ListOrdered
};

export default function Workflow() {
  const [activeStep, setActiveStep] = useState(1);

  const selectedStepData = workflowSteps.find(s => s.step === activeStep) || workflowSteps[0];

  return (
    <section id="workflow" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <WorkflowIcon size={14} />
            <span>Operational Pipeline</span>
          </span>
          <h2 className="section-title">How the System Works</h2>
          <p className="section-subtitle">
            A step-by-step trace of how a tutor application moves from client-side capture through server validation, JPA persistence, and retrieval.
          </p>
        </div>

        {/* Stepper Navigation Track */}
        <div className="stepper-track glass-card">
          <div className="stepper-horizontal">
            {workflowSteps.map((s) => {
              const Icon = stepIconMap[s.icon] || Cpu;
              const isCurrent = s.step === activeStep;
              const isPast = s.step < activeStep;

              return (
                <div 
                  key={s.step} 
                  className={`stepper-node ${isCurrent ? 'current' : ''} ${isPast ? 'completed' : ''}`}
                  onClick={() => setActiveStep(s.step)}
                >
                  <div className="stepper-circle">
                    <Icon size={18} />
                  </div>
                  <div className="stepper-info">
                    <span className="stepper-step-num">Step 0{s.step}</span>
                    <span className="stepper-label">{s.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Step Showcase Spotlight */}
        <div className="step-spotlight glass-card">
          <div className="spotlight-left">
            <div className="spotlight-badge-row">
              <span className="spotlight-step-tag">Step {selectedStepData.step} of 7</span>
              <span className="spotlight-actor-pill">Actor: {selectedStepData.actor}</span>
              <span className="spotlight-protocol-pill">{selectedStepData.badge}</span>
            </div>

            <h3 className="spotlight-title">{selectedStepData.title}</h3>
            <p className="spotlight-desc">{selectedStepData.description}</p>

            <div className="spotlight-nav-actions">
              <button 
                className="btn btn-secondary"
                disabled={activeStep === 1}
                onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
              >
                Previous Step
              </button>
              <button 
                className="btn btn-primary"
                disabled={activeStep === workflowSteps.length}
                onClick={() => setActiveStep(prev => Math.min(workflowSteps.length, prev + 1))}
              >
                <span>Next Step</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="spotlight-right">
            <div className="step-flow-visualizer">
              <div className="visualizer-header">
                <GitBranch size={16} className="text-blue" />
                <span>Runtime Execution Trace</span>
              </div>
              <div className="visualizer-body">
                {activeStep === 1 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">React State Form Input:</div>
                    <code>{`{
  "name": "Arun",
  "subject": "Java",
  "qualification": "B.E",
  "phoneNumber": "9876543210",
  "experience": 3
}`}</code>
                  </div>
                )}
                {activeStep === 2 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">HTTP Asynchronous Dispatch:</div>
                    <code>{`POST /addTutor HTTP/1.1
Host: localhost:8080
Content-Type: application/json
Accept: application/json`}</code>
                  </div>
                )}
                {activeStep === 3 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">TutorController Mapping:</div>
                    <code>{`@PostMapping("/addTutor")
public ResponseEntity<Tutor> addTutor(@RequestBody Tutor tutor) {
    Tutor savedTutor = tutorService.addTutor(tutor);
    return new ResponseEntity<>(savedTutor, HttpStatus.OK);
}`}</code>
                  </div>
                )}
                {activeStep === 4 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">TutorService Business Rule Guard:</div>
                    <code>{`if (tutor.getExperience() < 0) {
    throw new InvalidExperienceException("Experience cannot be negative.");
}`}</code>
                  </div>
                )}
                {activeStep === 5 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">Spring Data JPA Persistence:</div>
                    <code>{`// Executes SQL: INSERT INTO tutor (...) VALUES (...)
return tutorRepo.save(tutor);`}</code>
                  </div>
                )}
                {activeStep === 6 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">HTTP 200 OK Response Serialization:</div>
                    <code>{`HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 1, "name": "Arun", "experience": 3, ... }`}</code>
                  </div>
                )}
                {activeStep === 7 && (
                  <div className="vis-code-snippet">
                    <div className="vis-code-label">Dynamic Roster Retrieval Query:</div>
                    <code>{`GET /getAllTutors HTTP/1.1
Accept: application/json

Response: [ { "id": 1, ... }, { "id": 2, ... } ]`}</code>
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
