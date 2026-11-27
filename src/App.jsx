import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import SkyDecorations from './components/SkyDecorations';
import ThreeCloudBackground from './components/ThreeCloudBackground';
import Hero from './components/Hero';
import About from './components/About';
import TechStackSection from './components/TechStackSection';
import PortfolioShowcase from './components/PortfolioShowcase';
import Guestbook from './components/Guestbook';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#FFFDF9] text-[#1E293B] antialiased selection:bg-[#F9A8D4]/30 selection:text-[#1E293B] overflow-x-hidden">
      {/* Short sweet preloader */}
      {isLoading && <Preloader onLoaded={() => setIsLoading(false)} />}

      {/* Interactive Soft Pink Cursor Glow Follower */}
      <CursorGlow />

      {/* Balanced, non-cluttered floating soft purple balloons and custom fluffy clouds */}
      <SkyDecorations />

      {/* Floating Glass Navbar */}
      <Navbar />

      {/* Hero Section with Interactive 3D Ambient Canvas */}
      <div className="relative z-10">
        <ThreeCloudBackground />
        <Hero />
      </div>

      {/* Main Content Sections with z-10 to stay cleanly above background */}
      <div className="relative z-10">
        {/* About & Quick Stats Bento Grid */}
        <About />

        {/* Tech Stack & Tools Ecosystem Section (Inspired by lamzdev.com) */}
        <TechStackSection />

        {/* Portfolio Showcase (Projects, Certificates, Achievements) */}
        <PortfolioShowcase />

        {/* Interactive Guestbook & Comments with Avatars */}
        <Guestbook />

        {/* Footer & Contact */}
        <Footer />
      </div>
    </div>
  );
}

