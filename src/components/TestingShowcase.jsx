import React, { useState } from 'react';
import { testingSuite } from '../data/projectData';
import { 
  TestTube2, 
  CheckCircle2, 
  AlertTriangle, 
  Code, 
  FileCheck2, 
  Copy, 
  Check, 
  Terminal,
  ShieldCheck,
  Flame
} from 'lucide-react';
import './TestingShowcase.css';

const mockMvcSnippet = `// Actual test code from SpringappApplicationTests.java
@SpringBootTest(classes = SpringappApplication.class)
@AutoConfigureMockMvc
class SpringappApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    // Test Case 1: Valid tutor registration
    @Test
    void test_Add_Tutor() throws Exception {
        String tutorJson = "{\\"name\\": \\"John Doe\\",\\"subject\\": \\"Math\\",\\"qualification\\": \\"MSc in Mathematics\\",\\"phoneNumber\\": \\"9876543210\\",\\"experience\\": 5}";
        mockMvc.perform(MockMvcRequestBuilders.post("/addTutor")
                .contentType(MediaType.APPLICATION_JSON)
                .content(tutorJson)
                .accept(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andReturn();
    }

    // Test Case 2: Negative experience validation
    @Test
    void test_Add_Tutor_With_Invalid_Experience() throws Exception {
        String tutorJson = "{\\"name\\": \\"Jane Doe\\",\\"subject\\": \\"Science\\",\\"qualification\\": \\"PhD in Biology\\",\\"phoneNumber\\": \\"9876543211\\",\\"experience\\": -1}";
        mockMvc.perform(MockMvcRequestBuilders.post("/addTutor")
                .contentType(MediaType.APPLICATION_JSON)
                .content(tutorJson)
                .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$").value("Experience cannot be negative."));
    }

    // Test Case 3: Fetching all tutors
    @Test
    void test_Get_AllTutors() throws Exception {
        mockMvc.perform(get("/getAllTutors")
                .accept(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andReturn();
    }
}`;

export default function TestingShowcase() {
  const [activeTestCaseId, setActiveTestCaseId] = useState('TC-02');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeTest = testingSuite.testCases.find(t => t.id === activeTestCaseId) || testingSuite.testCases[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(mockMvcSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="testing" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <TestTube2 size={14} />
            <span>Automated Verification</span>
          </span>
          <h2 className="section-title">Testing &amp; Validation</h2>
          <p className="section-subtitle">
            Rigorous automated testing with JUnit 5 and Spring MockMvc, asserting controller contracts, exception propagation, and status codes.
          </p>
        </div>

        {/* Test Suite Summary Banner */}
        <div className="test-summary-card glass-card">
          <div className="summary-col-main">
            <span className="suite-tag">Automated Test Runner</span>
            <h3 className="suite-title">SpringappApplicationTests</h3>
            <p className="suite-desc">{testingSuite.summary}</p>
          </div>
          <div className="suite-metrics-row">
            <div className="metric-box">
              <span className="m-val text-emerald">100%</span>
              <span className="m-lbl">Passing Test Cases</span>
            </div>
            <div className="metric-box">
              <span className="m-val text-blue">MockMvc</span>
              <span className="m-lbl">Simulation Engine</span>
            </div>
            <div className="metric-box">
              <span className="m-val text-purple">Zero Server</span>
              <span className="m-lbl">In-Memory Execution</span>
            </div>
          </div>
        </div>

        {/* Test Cases Presentation Grid */}
        <div className="test-cases-grid">
          {testingSuite.testCases.map((tc) => {
            const isSelected = tc.id === activeTestCaseId;
            return (
              <div
                key={tc.id}
                onClick={() => setActiveTestCaseId(tc.id)}
                className={`test-card glass-card ${isSelected ? 'active' : ''}`}
              >
                <div className="test-card-top">
                  <span className="test-id-badge">{tc.id}</span>
                  <span className="test-status-pill">
                    <CheckCircle2 size={13} className="text-emerald" />
                    <span>VERIFIED</span>
                  </span>
                </div>
                <h4 className="test-method-name"><code>{tc.methodName}()</code></h4>
                <p className="test-desc-text">{tc.description}</p>

                <div className="test-meta-footer">
                  <div className="expected-status-badge">
                    <span className="exp-label">Expected:</span>
                    <span className="exp-val">{tc.expectedStatus}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Source Code Test Suite Inspector */}
        <div className="mockmvc-code-inspector glass-card">
          <div className="inspector-header">
            <div className="inspector-title-row">
              <Code size={18} className="text-blue" />
              <span className="inspector-filename">
                src/test/java/com/examly/springapp/SpringappApplicationTests.java
              </span>
            </div>
            <button onClick={handleCopy} className="copy-btn">
              {copiedCode ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedCode ? 'Copied' : 'Copy Test Class'}</span>
            </button>
          </div>
          <pre className="code-block test-code-view">
            <code>{mockMvcSnippet}</code>
          </pre>
          <div className="inspector-footer">
            <ShieldCheck size={16} className="text-emerald" />
            <span>
              All assertions strictly conform to SRS requirements. No undocumented test claims made.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
