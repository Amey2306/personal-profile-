import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Approach } from './components/Approach';
import { Reporting } from './components/Reporting';
import { AILab } from './components/AILab';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';

function App() {
  return (
    <div className="bg-canvas min-h-screen text-ink selection:bg-amber-soft selection:text-ink">
      <Navbar />
      <main>
        <Hero />
        <Approach />
        <Reporting />
        <AILab />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <AIChat />
    </div>
  );
}

export default App;