/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black border-t border-white/5 py-16 relative">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Upper Layout Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/5">
          
          {/* Logo Brand Descriptor (Columns 1-4) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-charcoal border border-white/10 rounded-xl">
                <Sparkles className="w-4 h-4 text-brand-purple" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg tracking-tight text-white uppercase">
                  DRAXX<span className="text-brand-purple">.</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-brand-text-sec uppercase block -mt-1">
                  Creative Studio
                </span>
              </div>
            </div>
            
            <p className="text-brand-text-sec text-xs sm:text-sm font-light max-w-sm leading-relaxed">
              We design luxury brand systems and high-converting visual assets that command immense attention, foster immediate trust, and secure maximum business growth.
            </p>
          </div>

          {/* Quick Links Column (Columns 5-8) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#666666]">
              Core Directives
            </h4>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              <li>
                <button 
                  onClick={() => onScrollToSection('home')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('about')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  About Studio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('services')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('projects')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('process')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  Methodology
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('contact')} 
                  className="text-brand-text-sec hover:text-brand-purple transition-all cursor-pointer focus:outline-none"
                >
                  Initiate Alignment
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Coordinates Column (Columns 9-12) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#666666]">
              Studio Channels
            </h4>
            <div className="space-y-2 text-sm text-brand-text-sec font-light">
              <div>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=draxxstudio42@gmail.com" 
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-all text-white font-medium"
                >
                  draxxstudio42@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=draxxstudio42@gmail.com" 
                  aria-label="Email"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-brand-charcoal hover:bg-brand-purple border border-white/5 rounded-lg text-brand-text-sec hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a 
                  href="https://linkedin.com/in/draxx-studio-165b19414/" 
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-brand-charcoal hover:bg-brand-purple border border-white/5 rounded-lg text-[#888888] hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.instagram.com/draxxstudio_/" 
                  aria-label="Instagram"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-brand-charcoal hover:bg-brand-purple border border-white/5 rounded-lg text-[#888888] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Layout Block */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <div className="text-[11px] font-mono text-[#666666] text-center sm:text-left">
            © {currentYear} DRAXX STUDIO. ALL RIGHTS RESERVED. DELIVERING WORLD-CLASS BRAND DESIGN.
          </div>
          
          <button
            onClick={handleBackToTop}
            className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-brand-text-sec hover:text-white cursor-pointer group focus:outline-none"
          >
            <span>RETRIEVE ORIGIN</span>
            <div className="p-2 bg-brand-charcoal group-hover:bg-brand-purple rounded-lg border border-white/5 transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
