import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ExpertiseSkills } from './components/ExpertiseSkills';
import { AnalyticsAI } from './components/AnalyticsAI';
import { ExperienceSection } from './components/ExperienceSection';
import { Contact } from './components/Contact';
import { QuickConnect } from './components/QuickConnect';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-canvas min-h-screen text-ink">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <ExpertiseSkills />
          <AnalyticsAI />
          <ExperienceSection />
          <Contact />
        </main>
        <QuickConnect />
      </div>
    </MotionConfig>
  );
}

export default App;