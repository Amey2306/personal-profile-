import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { AnalyticsAI } from './components/AnalyticsAI';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';

function App() {
  return (
    <div className="bg-white min-h-screen text-ink">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <AnalyticsAI />
        <Contact />
      </main>
      <AIChat />
    </div>
  );
}

export default App;