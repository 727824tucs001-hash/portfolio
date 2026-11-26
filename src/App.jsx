import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectOverview from './components/ProjectOverview';
import Features from './components/Features';
import TechStack from './components/TechStack';
import Architecture from './components/Architecture';
import Workflow from './components/Workflow';
import ApiDocs from './components/ApiDocs';
import DatabaseDesign from './components/DatabaseDesign';
import TestingShowcase from './components/TestingShowcase';
import FutureScope from './components/FutureScope';
import Highlights from './components/Highlights';
import SourceCode from './components/SourceCode';
import DeveloperProfile from './components/DeveloperProfile';
import Footer from './components/Footer';

function App() {
  return (
    <div className="showcase-application">
      {/* Sticky Glassmorphism Navigation */}
      <Navbar />

      {/* Main Showcase Presentation Flow */}
      <main>
        {/* 1. Hero with Interactive Product Mockup */}
        <Hero />

        {/* 2. Project Overview, Problem Statement & Objectives */}
        <ProjectOverview />

        {/* 3. Core Features with Interactive Server Validation Simulator */}
        <Features />

        {/* 4. Verified Technology Stack with Implementation Statuses */}
        <TechStack />

        {/* 5. System Architecture with Visual Bidirectional Flow & Code Samples */}
        <Architecture />

        {/* 6. Step-by-Step Workflow Pipeline */}
        <Workflow />

        {/* 7. Interactive REST API Documentation (Implemented vs Planned) */}
        <ApiDocs />

        {/* 8. Database Structure & Relational Entities */}
        <DatabaseDesign />

        {/* 9. Automated Testing & Spring MockMvc Verification */}
        <TestingShowcase />

        {/* 10. Future Enhancements & Full RBAC Matrix */}
        <FutureScope />

        {/* 11. Key Engineering Highlights */}
        <Highlights />

        {/* 12. Explore Source Code & Verified Codebase Structure */}
        <SourceCode />

        {/* 13. Project Developer Profile & Credentials */}
        <DeveloperProfile />
      </main>

      {/* Professional Project Footer */}
      <Footer />
    </div>
  );
}

export default App;
