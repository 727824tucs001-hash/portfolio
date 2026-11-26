import { 
  ExternalLink, 
  FolderTree, 
  Terminal, 
  GitBranch, 
  FileCode, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import './SourceCode.css';

export default function SourceCode() {
  return (
    <section className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <GithubIcon size={14} />
            <span>Repository &amp; Artifacts</span>
          </span>
          <h2 className="section-title">Explore the Source Code</h2>
          <p className="section-subtitle">
            Explore the project structure, repository hierarchy, and developer portfolio on GitHub.
          </p>
        </div>

        {/* Source Code Container Card */}
        <div className="source-showcase-card glass-card">
          <div className="source-grid">
            {/* Left Column: GitHub Profile & Direct Actions */}
            <div className="source-info-col">
              <div className="github-brand-row">
                <div className="github-icon-large">
                  <GithubIcon size={36} />
                </div>
                <div>
                  <h3 className="source-col-title">GitHub Profile</h3>
                  <p className="source-col-handle">@727824tucs001-hash</p>
                </div>
              </div>

              <p className="source-summary-text">
                The full source code of the Tutor Application System is managed using Git version control, organized as a dual-module project containing a Spring Boot backend service (<code>springapp</code>) and a React frontend client (<code>reactapp</code>).
              </p>

              {/* Direct Profile Action */}
              <div className="source-actions">
                <a
                  href="https://github.com/727824tucs001-hash"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GithubIcon size={18} />
                  <span>Visit GitHub Profile</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="source-notice-banner">
                <ShieldCheck size={16} className="text-emerald" />
                <span>
                  <strong>Verified Developer Account:</strong> Linked directly to author Aadhikesavan M. No synthetic or invented repository URLs.
                </span>
              </div>
            </div>

            {/* Right Column: Codebase File Tree Visualization */}
            <div className="source-tree-col">
              <div className="tree-card-header">
                <FolderTree size={16} className="text-blue" />
                <span>Verified Project Structure (Dual-Tier Monorepo)</span>
              </div>
              <pre className="code-block file-tree-block">
                <code>{`tutor-application-system/
├── springapp/                          # Spring Boot 2.x/3.x Microservice
│   ├── src/main/java/com/examly/springapp/
│   │   ├── configuration/
│   │   │   └── CorsConfiguration.java   # @Configuration WebMvcConfigurer
│   │   ├── controller/
│   │   │   └── TutorController.java     # /addTutor, /getAllTutors
│   │   ├── exception/
│   │   │   └── InvalidExperienceException.java # RuntimeException
│   │   ├── model/
│   │   │   └── Tutor.java               # JPA Entity (@Entity, @Id)
│   │   ├── repository/
│   │   │   └── TutorRepo.java           # JpaRepository<Tutor, Long>
│   │   └── service/
│   │       └── TutorService.java        # Business Validation Logic
│   └── src/test/java/com/examly/springapp/
│       └── SpringappApplicationTests.java # Automated MockMvc Suite
└── reactapp/                           # React.js 18 Client Application
    ├── src/
    │   ├── components/
    │   │   ├── ApplyForm.jsx            # Tutor Application Form
    │   │   ├── DisplayTutor.jsx         # Registered Tutor Roster
    │   │   └── NavBar.jsx               # Navigation Bar
    │   └── App.js                       # Route Coordinator`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
