import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Mission } from './components/Mission';
import { CallToAction } from './components/CallToAction';
import { About } from './components/About';
import { Socials } from './components/Socials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  // Simple dark mode toggle logic
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="relative min-h-screen">
      {/* Floating Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-primary-green text-white shadow-lg hover:bg-green-600 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        <span className="material-icons">{darkMode ? 'light_mode' : 'dark_mode'}</span>
      </button>

      <Hero />
      <main>
        <Features />
        <Gallery />
        <Mission />
        <CallToAction />
        <About />
        <Socials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;