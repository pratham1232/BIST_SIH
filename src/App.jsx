import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShortlistedNotice from './components/ShortlistedNotice';
import About from './components/About';
import EventPosters from './components/EventPosters';
import AboutBIST from './components/AboutBIST';
import ProblemStatements from './components/ProblemStatements';
import Rules from './components/Rules';
import Prizes from './components/Prizes';
import Registration from './components/Registration';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: 'var(--color-surface-body)', color: 'var(--color-text-primary)', transition: 'background-color 0.3s ease, color 0.3s ease' }}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="main-content">
        <Hero />
        <ShortlistedNotice />
        <About />
        <EventPosters />
        <AboutBIST />
        <ProblemStatements />
        <Rules />
        <Prizes />
        <Registration />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
