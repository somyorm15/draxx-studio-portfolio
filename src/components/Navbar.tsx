/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onScrollToSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Process', id: 'process' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background darken check
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section
      const scrollPosition = window.scrollY + 120; // offset
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-black/90 shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-white/5 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-brand-purple blur-md opacity-40 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative p-2 bg-brand-charcoal border border-white/10 rounded-xl">
              <Sparkles className="w-5 h-5 text-brand-purple group-hover:text-brand-violet transition duration-300" />
            </div>
          </div>
          <div>
            <div className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
              DRAXX<span className="text-brand-purple">.</span>
            </div>
            <div className="text-[10px] font-mono tracking-widest text-brand-text-sec uppercase">
              Brand Studio
            </div>
          </div>
        </button>

        {/* Desktop Navbar Items */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 font-display text-sm tracking-wide transition-all duration-300 cursor-pointer hover:text-white capitalize focus:outline-none ${
                    activeSection === item.id ? 'text-white' : 'text-brand-text-sec'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-purple rounded-full shadow-[0_0_10px_#7B4DFF]" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 bg-white text-brand-black font-display text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-brand-purple hover:text-white transition-all duration-300 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-pointer"
          >
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-white hover:text-brand-purple transition-all duration-300 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[73px] bg-brand-black/98 z-30 flex flex-col p-6 animate-fade-in md:hidden border-t border-white/5">
          <ul className="flex flex-col gap-6 py-6 border-b border-white/5">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left font-display text-xl py-2 cursor-pointer transition-colors focus:outline-none ${
                    activeSection === item.id ? 'text-brand-purple font-semibold' : 'text-brand-text-sec'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="pt-8">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-center py-4 bg-brand-purple text-white font-display uppercase tracking-widest text-sm font-semibold rounded-xl border border-white/10 shadow-[0_4px_20px_rgba(123,77,255,0.3)] hover:bg-brand-violet transition-all duration-300 cursor-pointer"
            >
              Start Your Project
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
