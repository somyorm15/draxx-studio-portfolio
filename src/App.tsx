/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, ArrowRight, MousePointer, Paintbrush, Layers, Code } from 'lucide-react';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
// @ts-ignore
import draxxLogo from './assets/images/draxx_logo_1780830112499.png';

export default function App() {
  
  // Smooth scroll callback orchestrator
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 90; // account for fixed header scroll snap
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-brand-black min-h-screen font-sans antialiased text-white relative">
      
      {/* 1. Transparent Sticky Glassmorphic Navbar */}
      <Navbar onScrollToSection={handleScrollToSection} />

      {/* 2. Hero Section (Most Critical Section) */}
      <section
        id="home"
        className="min-h-screen pt-32 pb-20 md:py-40 flex items-center relative overflow-hidden bg-brand-black border-b border-white/5"
      >
        {/* Subtle Animated Purple Glares and Particle Streaks in Background */}
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[140px] pointer-events-none animate-[pulse_6s_infinite_alternate]" />
        <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-[500px] h-[500px] bg-brand-violet/15 rounded-full blur-[140px] pointer-events-none animate-[pulse_8s_infinite=alternate]" />

        {/* Floating grid particles */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* Animated Light Trails */}
        <div className="absolute left-[10%] top-[40%] w-[250px] h-[1px] bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent animate-[flow-trail-right_12s_infinite]" />
        <div className="absolute right-[15%] bottom-[30%] w-[350px] h-[1px] bg-gradient-to-r from-transparent via-brand-violet/20 to-transparent animate-[flow-trail-left_14s_infinite]" />

        <style>{`
          @keyframes flow-trail-right {
            0% { transform: translateX(-100px); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(300px); opacity: 0; }
          }
          @keyframes flow-trail-left {
            0% { transform: translateX(100px); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(-300px); opacity: 0; }
          }
          @keyframes float-shape-slow {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          @keyframes float-shape-fast {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(12px) rotate(-8deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
        `}</style>

        <div className="max-w-[1200px] mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Copywriting Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-charcoal border border-white/8 rounded-full text-xs font-mono text-brand-text-sec shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-purple opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple"></span>
                </span>
                <span>AVAILABILITY BOOKING Q3</span>
              </div>

              {/* Stellar Headline */}
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.05] max-w-xxl">
                Design That Makes <br/>
                Brands Impossible <br/>
                <span className="text-gradient">To Ignore.</span>
              </h1>

              {/* Subheading */}
              <p className="text-brand-text-sec text-lg sm:text-xl font-light leading-relaxed max-w-xl">
                We help businesses stand out through strategic graphic design, visual storytelling, and powerful brand communication.
              </p>

              {/* Call-to-action Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => handleScrollToSection('projects')}
                  className="px-8 py-4 bg-white text-brand-black font-display font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-brand-purple hover:text-white transition-all duration-300 shadow-[0_8px_30px_rgba(255,255,255,0.08)] cursor-pointer focus:outline-none flex items-center justify-center gap-2 group"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
                </button>
                
                <button
                  onClick={() => handleScrollToSection('contact')}
                  className="px-8 py-4 bg-brand-charcoal border border-white/8 text-white font-display font-bold text-sm uppercase tracking-widest rounded-xl hover:text-white hover:bg-white/5 hover:border-white/15 transition-all duration-300 cursor-pointer focus:outline-none"
                >
                  Let's Talk
                </button>
              </div>

              {/* Bottom Credibility Row */}
              <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-wrap items-center gap-10 text-xs font-mono text-brand-text-sec">
                <div className="space-y-1">
                  <div className="text-[10px] text-[#555] uppercase tracking-wider">CREATIVE PILLARS</div>
                  <div className="font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Paintbrush className="w-3.5 h-3.5 text-brand-purple" /> Dynamic Geometry
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-[#555] uppercase tracking-wider">REFINEMENT SPEED</div>
                  <div className="font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-brand-purple" /> Exquisite Typographies
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-[#555] uppercase tracking-wider">DEPLOYMENT ENGINE</div>
                  <div className="font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Code className="w-3.5 h-3.5 text-brand-purple" /> Glassmorphic UI/UX
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Generated 3D Designer Character Illustration */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto aspect-square max-w-[450px] w-full">
                
                {/* Embedded Glowing backplate circle wrapper */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-purple/10 to-brand-violet/20 blur-[60px] pointer-events-none animate-pulse-slow" />
                
                {/* Floating vector wireframes card design decoration */}
                <div 
                  className="absolute top-6 left-6 p-4 glassmorphism rounded-xl border border-white/10 shadow-2xl z-20 pointer-events-none hidden sm:flex items-center gap-3"
                  style={{ animation: 'float-shape-slow 6s ease-in-out infinite' }}
                >
                  <div className="p-2 bg-brand-purple/20 border border-brand-purple/30 rounded-lg text-brand-purple">
                    <Paintbrush className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono tracking-widest text-[#666666] uppercase">Active Vector</div>
                    <div className="text-[11px] font-display font-semibold text-white">Grid System Lined</div>
                  </div>
                </div>

                <div 
                  className="absolute bottom-10 right-4 p-4 glassmorphism rounded-xl border border-white/10 shadow-2xl z-20 pointer-events-none hidden sm:flex items-center gap-3"
                  style={{ animation: 'float-shape-fast 5s ease-in-out infinite' }}
                >
                  <div className="p-2 bg-brand-violet/20 border border-brand-violet/30 rounded-lg text-brand-violet">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] font-mono tracking-widest text-[#666666] uppercase">Theme Engine</div>
                    <div className="text-[11px] font-display font-semibold text-white">Neo-Luxury Slate</div>
                  </div>
                </div>

                {/* Main 3D graphic image block casing */}
                <div className="absolute inset-0 rounded-3xl bg-brand-charcoal overflow-hidden border border-white/8 shadow-[0_25px_60px_rgba(0,0,0,0.9)] group">
                  <img
                    src={draxxLogo}
                    alt="DRAXX Studio Main Logo Artwork"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out z-10 relative"
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <About />

      {/* 4. Services Section */}
      <Services />

      {/* 5. Featured Projects + Interactive Case Studies Case */}
      <Projects />

      {/* 6. Methodology Workflow Timeline Section */}
      <Process />

      {/* 9. Contact Strategy Form Area */}
      <ContactForm />

      {/* 10. Minimal Coordinates Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

    </div>
  );
}
