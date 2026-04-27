import React from 'react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Intro from './sections/Intro';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  const [colorTheme, setTheme] = useTheme();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-500 selection:bg-blue-500 selection:text-white">
      {/* Navigation Bar with Theme Toggle */}
      <Navbar colorTheme={colorTheme} setTheme={setTheme} />

      <main>
        {/* Intro Section: Highlights MERN Stack and IT Background */}
        <Intro />

        {/* About Section: Focuses on B.Tech IT at Babu Banarasi Das ITM */}
        <About />
         
        {/* Skills Section: Unified "ALL SKILLS" category grid */}
        <Skills />

        {/* Projects Section: Dynamic GitHub Fetch & Manual MERN Highlights */}
        <Projects />

        {/* Contact Section: Verified links and contact info */}
        <Contact />
      </main>

      {/* Modern Minimal Footer */}
      <footer className="py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Priyanshu <span className="text-blue-600">Singh</span>
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Building web solutions.
            </p>
          </div>
          
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © 2026 Priyanshu Singh
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;