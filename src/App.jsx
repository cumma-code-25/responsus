import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import CommunitySection from './components/CommunitySection.jsx'
import Footer from './components/Footer.jsx'
import './App.css'
import ResponsusAboutSection from './components/ResponsusAboutSection.jsx'
import EcosystemSection from './components/EcosystemSection.jsx'
import SupportSection from './components/SupportSection.jsx'
import ImpactCarousel from './components/ImpactCarousel.jsx'
import WhyPartnerSection from './components/WhyPartner.jsx'
import ContactSection from './components/ContactSection.jsx'

function App() {
  return (
    <div className="w-auto min-h-screen bg-white text-slate-900 font-sans selection:bg-green-100 selection:text-green-900">
      <Navbar />
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <div id="join">
          <CommunitySection />
        </div>
        <div id="ecosystem">
          <EcosystemSection />
        </div>
        <div id="support">
          <SupportSection />
        </div>
        <div id="about">
          <ResponsusAboutSection />
        </div>
        <div id="why">
          <WhyPartnerSection />
          <ImpactCarousel />
        </div>
        <div id="contact">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App