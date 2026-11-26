export const projectMeta = {
  title: "Tutor Application System",
  subtitle: "A Smart and Structured Platform for Tutor Registration and Management",
  tagline: "Academic Software Development Project | Full-Stack Web Application",
  description:
    "The Tutor Application System is a web-based application designed to streamline tutor registration, maintain tutor information, validate application data, and support efficient tutor management through RESTful APIs.",
  developer: {
    name: "Aadhikesavan M",
    role: "Computer Science and Engineering Student | Aspiring Full Stack Developer",
    college: "Sri Krishna College of Technology, Coimbatore",
    email: "aadhim836@gmail.com",
    linkedin: "https://www.linkedin.com/in/aadhikesavan-m-47a7793b6",
    github: "https://github.com/727824tucs001-hash",
    degree: "B.E. Computer Science and Engineering",
    batch: "2024 - 2028",
    interests: ["Spring Boot Microservices", "Full-Stack Development", "System Design", "Cloud Native Solutions"]
  },
  stats: [
    { label: "Core API Status", value: "Implemented & Tested", subtext: "Verified via Spring MockMvc" },
    { label: "Architecture", value: "Layered Spring Boot", subtext: "Controller - Service - Repo - Entity" },
    { label: "Data Persistence", value: "Spring Data JPA", subtext: "MySQL Database Integration" },
    { label: "Validation Tier", value: "Server-Side Rules", subtext: "Strict Business Rule Enforcement" }
  ]
};

export const navLinks = [
  { id: "hero", label: "Home" },
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "technology", label: "Technology" },
  { id: "architecture", label: "Architecture" },
  { id: "workflow", label: "Workflow" },
  { id: "api-documentation", label: "API Documentation" },
  { id: "database", label: "Database" },
  { id: "testing", label: "Testing" },
  { id: "future-scope", label: "Future Scope" },
  { id: "contact", label: "Contact" }
];

export const projectOverview = {
  heading: "About the Project",
  description:
    "The Tutor Application System aims to provide a structured way for prospective tutors to submit their details and for educational institutions to manage tutor information efficiently. The system focuses on tutor registration, data validation, REST API integration, and database persistence.",
  problemStatement:
    "Prospective tutors often lack a streamlined method to submit applications, showcase qualifications, and connect with educational institutions. Manual and paper-based onboarding can be slow, inconsistent, and difficult to manage.",
  problems: [
    {
      id: "manual-reg",
      title: "Manual Tutor Registration",
      desc: "Slow paper forms and ad-hoc submission methods lead to error-prone data collection and delayed processing.",
      icon: "FileSpreadsheet"
    },
    {
      id: "info-loss",
      title: "Difficulty Maintaining Tutor Information",
      desc: "Scattered records across physical files and spreadsheets make maintaining up-to-date educator records cumbersome.",
      icon: "DatabaseZap"
    },
    {
      id: "unstructured-tracking",
      title: "Lack of Structured Application Tracking",
      desc: "Applicants and administrative managers have no centralized tracking mechanism for submission statuses and profile reviews.",
      icon: "GitPullRequestDraft"
    },
    {
      id: "validation-gaps",
      title: "Data Validation Challenges",
      desc: "Absence of strict automated backend checks allows invalid experience figures, formatting errors, and corrupted records.",
      icon: "AlertOctagon"
    },
    {
      id: "retrieval-bottlenecks",
      title: "Difficulty Retrieving Tutor Records",
      desc: "Retrieving educator records on demand requires laborious manual lookups rather than quick, standardized JSON API queries.",
      icon: "SearchX"
    }
  ],
  objectives: [
    { title: "Simplify Tutor Registration", detail: "Provide a clean, accessible interface and REST endpoint to onboard educator profiles effortlessly." },
    { title: "Maintain Organized Tutor Records", detail: "Centralize all educator credentials, subject domains, and contact figures in structured persistence." },
    { title: "Validate Tutor Experience", detail: "Enforce strict server-side business rules to prevent negative or corrupted experience values." },
    { title: "Provide REST API-Based Communication", detail: "Establish clean, decoupled HTTP endpoints using standardized JSON request and response payloads." },
    { title: "Retrieve Registered Tutor Information", detail: "Enable instant queries returning structured JSON arrays of all persisted tutor records." },
    { title: "Support Future Application & Verification", detail: "Lay architectural groundwork for multi-tier RBAC, document verification, and administrative approvals." }
  ]
};

export const coreFeatures = [
  {
    id: 1,
    title: "Tutor Registration",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Allows prospective educators or administrators to submit tutor profiles containing name, subject specialization, educational qualification, 10-digit phone number, and verified years of teaching experience.",
    endpoint: "POST /addTutor",
    fields: ["name", "subject", "qualification", "phoneNumber", "experience"],
    icon: "UserPlus"
  },
  {
    id: 2,
    title: "Tutor Data Validation",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Robust server-side validation executed in the service layer. Rejects negative experience inputs by throwing InvalidExperienceException, producing a standardized HTTP 400 Bad Request with 'Experience cannot be negative.'",
    endpoint: "POST /addTutor (Validation Guard)",
    fields: ["experience >= 0 Validation", "InvalidExperienceException", "HTTP 400 Bad Request Handler"],
    icon: "ShieldAlert"
  },
  {
    id: 3,
    title: "Tutor Information Retrieval",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Retrieves complete repository of registered tutors through a standardized GET endpoint. Returns records formatted as a clean, structured JSON array for frontend consumption and administrative listing.",
    endpoint: "GET /getAllTutors",
    fields: ["JSON Array Response", "HttpStatus.OK (200)", "Full Entity Mapping"],
    icon: "FolderGit2"
  },
  {
    id: 4,
    title: "Database Management & Persistence",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Automatic persistence and object-relational mapping using Spring Data JPA. TutorRepo extends JpaRepository, enabling effortless CRUD transactions, automated schema mapping, and reliable data persistence.",
    endpoint: "Spring Data JPA / TutorRepo",
    fields: ["JpaRepository<Tutor, Long>", "Entity Lifecycle", "Automated SQL Dialect"],
    icon: "HardDrive"
  },
  {
    id: 5,
    title: "Layered Spring Boot Architecture",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Strict separation of concerns isolating Controller (HTTP serialization & status routing), Service (business rules & exceptions), Repository (data queries), and Entity (domain model).",
    endpoint: "Controller -> Service -> Repository -> Model",
    fields: ["TutorController", "TutorService", "TutorRepo", "Tutor Model"],
    icon: "Layers"
  },
  {
    id: 6,
    title: "CORS Configuration",
    tag: "Core Implemented",
    status: "Implemented & Tested",
    description: "Dedicated CorsConfiguration class marked with @Configuration and controller-level @CrossOrigin(origins = '*') to facilitate secure, decoupled cross-origin HTTP communication between React and Spring Boot.",
    endpoint: "Cross-Origin Resource Sharing",
    fields: ["@Configuration CorsConfiguration", "@CrossOrigin annotation", "Cross-Domain Headers"],
    icon: "Network"
  }
];

export const techStack = [
  {
    category: "Frontend",
    description: "Single-page responsive web client built with modern React principles",
    items: [
      { name: "React.js", version: "v18.2.0", role: "Component-driven user interface & reactive state", status: "Implemented" },
      { name: "JavaScript", version: "ES6+", role: "Asynchronous fetch API & client-side validation logic", status: "Implemented" },
      { name: "HTML5", version: "Modern Semantic", role: "Accessible web structure and structured forms", status: "Implemented" },
      { name: "CSS3", version: "Flexbox & Grid", role: "Responsive styling, CSS variables & animations", status: "Implemented" }
    ]
  },
  {
    category: "Backend",
    description: "Enterprise Java framework powering robust RESTful microservices",
    items: [
      { name: "Java", version: "JDK 17", role: "Core backend language providing strong typing and OOP", status: "Implemented" },
      { name: "Spring Boot", version: "v2.x / v3.x", role: "Dependency injection, auto-configuration & REST controllers", status: "Implemented" },
      { name: "RESTful APIs", version: "JSON / HTTP", role: "Decoupled web endpoints for client-server communication", status: "Implemented" }
    ]
  },
  {
    category: "Database & Persistence",
    description: "Reliable relational data storage and object-relational mapping tier",
    items: [
      { name: "MySQL", version: "v8.0+", role: "Relational database persisting structured tutor entities", status: "Implemented" },
      { name: "Spring Data JPA", version: "Spring ORM", role: "Repository abstraction and automated query derivation", status: "Implemented" },
      { name: "Hibernate", version: "Core ORM", role: "Object-Relational Mapping, entity lifecycle & DDL generation", status: "Implemented" }
    ]
  },
  {
    category: "Testing & QA",
    description: "Automated test suites validating controller contracts and business logic",
    items: [
      { name: "JUnit 5", version: "Jupiter Engine", role: "Unit and integration assertion framework", status: "Implemented & Tested" },
      { name: "Spring MockMvc", version: "Spring Test", role: "Simulated HTTP client testing endpoints without live server", status: "Implemented & Tested" }
    ]
  },
  {
    category: "Tools & Ecosystem",
    description: "Version control, developer workflows, and API specifications",
    items: [
      { name: "Git", version: "VCS", role: "Distributed version control and revision tracking", status: "Implemented" },
      { name: "GitHub", version: "Cloud VCS", role: "Repository hosting, code reviews and portfolio showcase", status: "Implemented" },
      { name: "Swagger / OpenAPI", version: "v3 Spec", role: "Interactive API documentation & schema explorer", status: "Planned / Configurable" }
    ]
  }
];

export const architectureLayers = [
  {
    id: "client",
    title: "Client Tier: React.js SPA",
    subtitle: "Browser / Presentation Layer",
    tech: "React 18, Fetch API, HTML5/CSS3",
    role: "Renders user onboarding forms and registered tutor rosters. Captures user input, handles client-side form sanitization, dispatches asynchronous HTTP JSON requests, and reacts to HTTP status codes (200 OK / 400 Bad Request).",
    codeSample: `// Client-side POST request dispatch
const response = await fetch(\`\${API_BASE_URL}/addTutor\`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(tutorData)
});`
  },
  {
    id: "gateway",
    title: "Network & Security Tier: CORS & HTTP",
    subtitle: "Cross-Origin Resource Sharing",
    tech: "CorsConfiguration & @CrossOrigin",
    role: "Ensures seamless communication across distinct origins (e.g., React on port 8081 / 3000 to Spring Boot on port 8080). Handles pre-flight OPTIONS requests, allowed headers, and HTTP methods.",
    codeSample: `@Configuration
public class CorsConfiguration implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**").allowedOrigins("*").allowedMethods("*");
    }
}`
  },
  {
    id: "controller",
    title: "Controller Tier: TutorController",
    subtitle: "REST API Request Routing",
    tech: "@RestController, @PostMapping, @GetMapping",
    role: "Exposes REST endpoints (/addTutor, /getAllTutors). Serializes JSON payloads into Java POJOs via @RequestBody, delegates execution to TutorService, and captures InvalidExperienceException via @ExceptionHandler.",
    codeSample: `@PostMapping("/addTutor")
public ResponseEntity<Tutor> addTutor(@RequestBody Tutor tutor) {
    Tutor savedTutor = tutorService.addTutor(tutor);
    return new ResponseEntity<>(savedTutor, HttpStatus.OK);
}`
  },
  {
    id: "service",
    title: "Service Tier: TutorService",
    subtitle: "Business Logic & Validation Layer",
    tech: "@Service, InvalidExperienceException",
    role: "Core domain logic orchestrator. Enforces critical business rules, including verifying that tutor experience is not negative (throws InvalidExperienceException(\"Experience cannot be negative.\")), and communicates with TutorRepo.",
    codeSample: `public Tutor addTutor(Tutor tutor) {
    if (tutor.getExperience() < 0) {
        throw new InvalidExperienceException("Experience cannot be negative.");
    }
    return tutorRepo.save(tutor);
}`
  },
  {
    id: "repository",
    title: "Repository Tier: TutorRepo",
    subtitle: "Spring Data JPA Persistence Abstraction",
    tech: "JpaRepository<Tutor, Long>",
    role: "Extends Spring Data JpaRepository. Translates object transactions into optimized SQL statements without boilerplate code. Supports save(), findAll(), findById(), and custom query methods.",
    codeSample: `public interface TutorRepo extends JpaRepository<Tutor, Long> {
    List<Tutor> findBySubjectIgnoreCase(String subject);
}`
  },
  {
    id: "database",
    title: "Storage Tier: MySQL Database",
    subtitle: "Relational Persistence",
    tech: "MySQL 8.0 InnoDB Engine",
    role: "Stores persistent records within the \`tutor\` table with automatic primary key indexing (\`id\` AUTO_INCREMENT), UTF-8 encoding, and ACID transaction guarantees.",
    codeSample: `CREATE TABLE tutor (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    qualification VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    experience INT NOT NULL
);`
  }
];

export const workflowSteps = [
  {
    step: 1,
    title: "User Enters Tutor Details",
    actor: "Educator / Applicant",
    description: "The user enters their personal and professional details in the web application: Name, Subject, Qualification, Phone Number, and Experience (in years).",
    badge: "Frontend Input",
    icon: "FileEdit"
  },
  {
    step: 2,
    title: "REST API Request Dispatched",
    actor: "React.js Client",
    description: "The React client packages the form state into a standardized JSON payload and dispatches an asynchronous HTTP POST request to `/addTutor`.",
    badge: "HTTP POST",
    icon: "Send"
  },
  {
    step: 3,
    title: "Controller Receives Request",
    actor: "TutorController",
    description: "Spring Boot's `TutorController` intercepts the incoming POST request, deserializes the JSON body into a `Tutor` entity instance, and delegates processing to `TutorService`.",
    badge: "Controller Routing",
    icon: "Cpu"
  },
  {
    step: 4,
    title: "Experience Validation Check",
    actor: "TutorService",
    description: "The service layer evaluates `tutor.getExperience() < 0`. If negative, it throws `InvalidExperienceException` immediately triggering an HTTP 400 Bad Request response.",
    badge: "Business Validation",
    icon: "ShieldCheck"
  },
  {
    step: 5,
    title: "Database Persistence via JPA",
    actor: "TutorRepo",
    description: "Upon successful validation, `TutorService` invokes `tutorRepo.save(tutor)`. Spring Data JPA executes an INSERT statement into the MySQL `tutor` table and assigns a generated ID.",
    badge: "JPA Save",
    icon: "Database"
  },
  {
    step: 6,
    title: "Backend Returns HTTP Response",
    actor: "Spring Boot",
    description: "The controller wraps the newly saved Tutor object with an HTTP 200 OK status code and returns it as a JSON payload to the React frontend.",
    badge: "HTTP 200 OK",
    icon: "CheckCircle2"
  },
  {
    step: 7,
    title: "Data Retrieval via GET API",
    actor: "Frontend Roster",
    description: "Registered tutor records can be dynamically retrieved at any time by issuing an HTTP GET to `/getAllTutors`, returning an array of all persisted tutors.",
    badge: "HTTP GET Roster",
    icon: "ListOrdered"
  }
];

export const implementedEndpoints = [
  {
    id: "add-tutor",
    method: "POST",
    path: "/addTutor",
    title: "Add New Tutor",
    status: "Implemented & Tested",
    description: "Registers a new tutor record in the system with server-side validation. Persists the entity if experience >= 0, otherwise produces an HTTP 400 error response.",
    requestHeaders: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    requestBody: {
      name: "Arun",
      subject: "Java",
      qualification: "B.E",
      phoneNumber: "9876543210",
      experience: 3
    },
    successResponse: {
      status: 200,
      statusText: "OK",
      body: {
        id: 1,
        name: "Arun",
        subject: "Java",
        qualification: "B.E",
        phoneNumber: "9876543210",
        experience: 3
      }
    },
    errorResponse: {
      status: 400,
      statusText: "Bad Request",
      body: "Experience cannot be negative."
    },
    curlSnippet: `curl -X POST "http://localhost:8080/addTutor" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Arun",
    "subject": "Java",
    "qualification": "B.E",
    "phoneNumber": "9876543210",
    "experience": 3
  }'`
  },
  {
    id: "get-all-tutors",
    method: "GET",
    path: "/getAllTutors",
    title: "Retrieve All Tutors",
    status: "Implemented & Tested",
    description: "Fetches the full collection of registered tutors stored in the database as a JSON array. Verified by automated MockMvc tests checking array schema and 200 OK status.",
    requestHeaders: {
      "Accept": "application/json"
    },
    requestBody: null,
    successResponse: {
      status: 200,
      statusText: "OK",
      body: [
        {
          id: 1,
          name: "Arun",
          subject: "Java",
          qualification: "B.E",
          phoneNumber: "9876543210",
          experience: 3
        },
        {
          id: 2,
          name: "Priya Sharma",
          subject: "Mathematics",
          qualification: "M.Sc Mathematics",
          phoneNumber: "9876543211",
          experience: 5
        },
        {
          id: 3,
          name: "Karthik Rajan",
          subject: "Computer Science",
          qualification: "M.Tech CSE",
          phoneNumber: "9876543212",
          experience: 4
        }
      ]
    },
    errorResponse: null,
    curlSnippet: `curl -X GET "http://localhost:8080/getAllTutors" \\
  -H "Accept: application/json"`
  }
];

export const plannedEndpoints = [
  {
    category: "Full Tutor CRUD Operations",
    endpoints: [
      { method: "GET", path: "/getTutorById/{id}", desc: "Fetch a single tutor by primary key ID.", status: "Planned Scope" },
      { method: "PUT", path: "/updateTutor/{id}", desc: "Update existing tutor profile fields with experience check.", status: "Planned Scope" },
      { method: "DELETE", path: "/deleteTutor/{id}", desc: "Remove a tutor record from the database.", status: "Planned Scope" },
      { method: "GET", path: "/getTutorsBySubject/{subject}", desc: "Filter educators by subject specialization.", status: "Planned Scope" }
    ]
  },
  {
    category: "Application & Verification Workflow",
    endpoints: [
      { method: "POST", path: "/api/applications", desc: "Submit complete application with document attachment links.", status: "Planned Scope" },
      { method: "GET", path: "/api/applications/{id}", desc: "Retrieve applicant dossier and current review status.", status: "Planned Scope" },
      { method: "PUT", path: "/api/applications/{id}/approve", desc: "Authorize applicant (Education Manager / Admin only).", status: "Planned Scope" },
      { method: "PUT", path: "/api/applications/{id}/reject", desc: "Reject applicant with formal rejection reason remarks.", status: "Planned Scope" },
      { method: "GET", path: "/api/applications/{id}/history", desc: "Audit trail of lifecycle state transitions.", status: "Planned Scope" }
    ]
  },
  {
    category: "Authentication, Notifications & Analytics",
    endpoints: [
      { method: "POST", path: "/api/auth/register", desc: "Register new platform account with role assignment.", status: "Planned Scope" },
      { method: "POST", path: "/api/auth/login", desc: "Authenticate credentials and issue JWT bearer token.", status: "Planned Scope" },
      { method: "GET", path: "/api/notifications/{userId}", desc: "Fetch system notifications for a given user account.", status: "Planned Scope" },
      { method: "GET", path: "/api/analytics/tutors", desc: "Aggregate onboarding stats and approval ratios.", status: "Planned Scope" },
      { method: "GET", path: "/api/analytics/audit-logs", desc: "System compliance audit event logs.", status: "Planned Scope" }
    ]
  }
];

export const databaseStructure = {
  coreEntity: {
    name: "Tutor",
    tableName: "tutor",
    description: "The Tutor entity stores the essential information required for tutor registration and management. Spring Data JPA is used for database persistence through the repository layer.",
    columns: [
      { name: "id", type: "Long", dbType: "BIGINT", constraints: "PRIMARY KEY, AUTO_INCREMENT", desc: "Unique internal system identifier for each tutor." },
      { name: "name", type: "String", dbType: "VARCHAR(255)", constraints: "NOT NULL", desc: "Full legal name of the registered educator." },
      { name: "subject", type: "String", dbType: "VARCHAR(255)", constraints: "NOT NULL", desc: "Primary subject or domain taught by the tutor." },
      { name: "qualification", type: "String", dbType: "VARCHAR(255)", constraints: "NOT NULL", desc: "Highest academic degree or credential earned." },
      { name: "phoneNumber", type: "String", dbType: "VARCHAR(20)", constraints: "NOT NULL", desc: "10-digit primary phone contact number." },
      { name: "experience", type: "int", dbType: "INT", constraints: "NOT NULL, CHECK (>= 0)", desc: "Years of active teaching experience (must be non-negative)." }
    ]
  },
  extendedEntities: [
    {
      name: "Users",
      role: "Platform identity accounts supporting role-based access control (Admin, Education Manager, Tutor, Guest).",
      fields: ["id", "username", "email", "passwordHash", "role", "createdAt"],
      status: "Proposed Extended Scope"
    },
    {
      name: "Applications",
      role: "Application records tracking status (SUBMITTED, UNDER_REVIEW, APPROVED, REJECTED) with review notes.",
      fields: ["id", "tutorId", "status", "submittedAt", "reviewedBy", "notes"],
      status: "Proposed Extended Scope"
    },
    {
      name: "Qualifications",
      role: "Degree records per tutor with institution details, graduation years, and verification flags.",
      fields: ["id", "tutorId", "degree", "institution", "yearOfPassing", "isVerified"],
      status: "Proposed Extended Scope"
    },
    {
      name: "Documents",
      role: "Uploaded credential files (up to 20MB) supporting automated validation and manual review.",
      fields: ["id", "tutorId", "documentType", "fileUrl", "fileSize", "uploadDate"],
      status: "Proposed Extended Scope"
    },
    {
      name: "Notifications",
      role: "In-app alerts, email, and SMS updates dispatched to applicants on status shifts.",
      fields: ["id", "userId", "message", "channel", "isRead", "sentAt"],
      status: "Proposed Extended Scope"
    },
    {
      name: "AuditLog",
      role: "Immutable compliance logs tracking sensitive administrative approvals and configurations.",
      fields: ["id", "action", "performedBy", "ipAddress", "timestamp", "details"],
      status: "Proposed Extended Scope"
    }
  ]
};

export const testingSuite = {
  framework: "JUnit 5 + Spring Boot MockMvc (SpringappApplicationTests)",
  summary: "Comprehensive automated test suite verifying REST controller behavior, HTTP status codes, server validation exceptions, and class structure existence.",
  testCases: [
    {
      id: "TC-01",
      methodName: "test_Add_Tutor",
      description: "Registers a valid tutor with positive experience and verifies HTTP 200 OK status.",
      payload: {
        name: "John Doe",
        subject: "Math",
        qualification: "MSc in Mathematics",
        phoneNumber: "9876543210",
        experience: 5
      },
      expectedStatus: "HTTP 200 OK",
      expectedResult: "Tutor entity saved and returned as JSON payload.",
      status: "PASSING"
    },
    {
      id: "TC-02",
      methodName: "test_Add_Tutor_With_Invalid_Experience",
      description: "Attempts tutor submission with negative experience (-1) to ensure rejection.",
      payload: {
        name: "Jane Doe",
        subject: "Science",
        qualification: "PhD in Biology",
        phoneNumber: "9876543211",
        experience: -1
      },
      expectedStatus: "HTTP 400 Bad Request",
      expectedResult: "Exception caught; returns message 'Experience cannot be negative.'",
      status: "PASSING"
    },
    {
      id: "TC-03",
      methodName: "test_Get_AllTutors",
      description: "Performs GET request to /getAllTutors and verifies response is an array.",
      payload: null,
      expectedStatus: "HTTP 200 OK",
      expectedResult: "Valid JSON array ($ isArray) with registered tutor objects.",
      status: "PASSING"
    },
    {
      id: "TC-04",
      methodName: "test_Architecture_And_Class_Structure",
      description: "Automated reflection tests asserting that TutorController, TutorService, TutorRepo (extending JpaRepository), Tutor Model, and CorsConfiguration with @Configuration exist.",
      payload: null,
      expectedStatus: "Assertion Verified",
      expectedResult: "All layers and class contracts conform to strict architectural boundaries.",
      status: "PASSING"
    }
  ]
};

export const rbacMatrix = [
  { feature: "View All Tutors (getAllTutors)", guest: false, tutor: true, manager: true, admin: true },
  { feature: "Add Tutor / Submit Application (addTutor)", guest: "Initiate", tutor: "Self", manager: false, admin: true },
  { feature: "View / Edit Own Profile", guest: false, tutor: true, manager: false, admin: true },
  { feature: "Upload Qualification Documents", guest: false, tutor: "Own", manager: "Review", admin: true },
  { feature: "Approve / Reject Application", guest: false, tutor: false, manager: true, admin: true },
  { feature: "Track Application Status", guest: false, tutor: "Own", manager: "All", admin: true },
  { feature: "View Own Analytics", guest: false, tutor: true, manager: "Team Scope", admin: true },
  { feature: "View Platform-wide Analytics", guest: false, tutor: false, manager: false, admin: true },
  { feature: "Manage Notifications", guest: false, tutor: "Own", manager: true, admin: true },
  { feature: "System / CORS Configuration", guest: false, tutor: false, manager: false, admin: true },
  { feature: "User & Role Management", guest: false, tutor: false, manager: false, admin: true },
  { feature: "View Audit Logs", guest: false, tutor: false, manager: false, admin: true }
];

export const futureRoadmap = [
  {
    title: "JWT-Based Authentication & Refresh Tokens",
    tag: "Security Tier",
    desc: "Issue role-scoped cryptographically signed JSON Web Tokens (JWT) for secure stateless sessions and automatic refresh tokens.",
    status: "Planned Scope"
  },
  {
    title: "Multi-Tier Role-Based Access Control (RBAC)",
    tag: "Authorization Tier",
    desc: "Granular authorization matrix distinguishing Guest, Tutor/Applicant, Education Manager, and System Administrator privileges.",
    status: "Planned Scope"
  },
  {
    title: "Specialized Role Dashboards",
    tag: "Experience Tier",
    desc: "Dedicated user portals tailored to Applicants (application status tracker), Education Managers (review queues), and Admins (system metrics).",
    status: "Planned Scope"
  },
  {
    title: "Qualification Document Verification",
    tag: "Compliance Tier",
    desc: "Support for uploading educational certificates (up to 20MB) with previewing, file hash checks, and approval status markers.",
    status: "Planned Scope"
  },
  {
    title: "Automated Status Transitions & Audit History",
    tag: "Workflow Tier",
    desc: "Formal lifecycle tracking: Submitted -> Under Review -> Approved / Rejected with reviewer timestamps and reason notes.",
    status: "Planned Scope"
  },
  {
    title: "Omnichannel Notifications (Email & SMS)",
    tag: "Communication Tier",
    desc: "Trigger real-time alert updates to applicants whenever reviewers advance or comment on application dossiers.",
    status: "Planned Scope"
  },
  {
    title: "Educational Analytics & Reporting Engine",
    tag: "Insights Tier",
    desc: "Comprehensive analytics covering tutor subject coverage, applicant approval ratios, turnaround times, and regional trends.",
    status: "Planned Scope"
  },
  {
    title: "Enterprise Audit Logging",
    tag: "Governance Tier",
    desc: "Immutable logs recording security-relevant events, access history, and administrative modifications for accreditation compliance.",
    status: "Planned Scope"
  }
];

export const projectHighlights = [
  {
    title: "Layered Spring Boot Architecture",
    description: "Strict isolation of concerns across Controller, Service, Repository, and Model layers ensures maintainability, clean code, and modular evolution.",
    icon: "Layers"
  },
  {
    title: "RESTful API Integration",
    description: "Decoupled client-server communication using standardized JSON request and response contracts adhering to REST conventions.",
    icon: "Network"
  },
  {
    title: "Server-Side Input Validation",
    description: "Zero-compromise business rule checks that guard database integrity by catching invalid and negative experience entries before persistence.",
    icon: "ShieldAlert"
  },
  {
    title: "JPA-Based Database Persistence",
    description: "Declarative persistence leveraging Spring Data JPA and Hibernate to automate SQL generation, transactions, and entity mappings.",
    icon: "Database"
  },
  {
    title: "Structured Tutor Data Management",
    description: "Consistent data schema organizing educator identities, verified credentials, subject domains, and direct contact numbers.",
    icon: "FolderKanban"
  },
  {
    title: "Automated MockMvc Testing",
    description: "Automated integration testing suite with MockMvc verifying HTTP request contracts, exception mapping, and JSON response shapes.",
    icon: "CheckCheck"
  }
];

export const demoTutorsList = [
  { id: 1, name: "Arun", subject: "Java", qualification: "B.E", experience: 3, phoneNumber: "9876543210", status: "Active" },
  { id: 2, name: "Dr. Sunita Rao", subject: "Mathematics", qualification: "Ph.D. Applied Math", experience: 8, phoneNumber: "9876543211", status: "Active" },
  { id: 3, name: "Karthik Rajan", subject: "Computer Science", qualification: "M.Tech CSE", experience: 4, phoneNumber: "9876543212", status: "Active" },
  { id: 4, name: "Ananya Iyer", subject: "Physics", qualification: "M.Sc Physics", experience: 6, phoneNumber: "9876543213", status: "Active" },
  { id: 5, name: "Vikram Malhotra", subject: "Data Structures", qualification: "B.Tech IT", experience: 5, phoneNumber: "9876543214", status: "Active" }
];
