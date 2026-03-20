import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import { Navbar } from './components/Navbar';
import { CaseStudy } from './pages/CaseStudy';
import { WhatIBuild } from './sections/WhatIBuild';
import { CurrentlyWorkingOn } from './sections/CurrentlyWorkingOn';
import { useEffect, useState } from 'react';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <div className="min-h-screen">
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        <main>
          <Routes>
            <Route path="/" element={
              <div className="flex flex-col">
                <Hero />
                <About />
                <WhatIBuild />
                <Skills />
                <CurrentlyWorkingOn />
                <Projects />
                <Experience />
                <Contact />
              </div>
            } />
            <Route path="/project/:id" element={<CaseStudy />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
