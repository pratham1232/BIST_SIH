import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import AboutBIST from './components/AboutBIST';
import ProblemStatements from './components/ProblemStatements';
import Rules from './components/Rules';
import Prizes from './components/Prizes';
import Registration from './components/Registration';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <div className="min-h-screen bg-dark-900 overflow-x-hidden">
      <Navbar />
      <main className="w-full flex flex-col items-center overflow-x-hidden">
        <Hero />
        <About />
        <AboutBIST />
        <ProblemStatements />
        <Rules />
        <Prizes />
        <Registration />
      </main>
      <Footer />
    </div>
  );
}
