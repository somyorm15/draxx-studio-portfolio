/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Mail, Linkedin, Instagram, ArrowUpRight, MessageSquare, Clock } from 'lucide-react';

export default function ContactForm() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-charcoal/20 border-b border-white/5 relative overflow-hidden">
      {/* Background glowing flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-purple/10 border border-brand-purple/20 text-brand-purple rounded-full text-xs font-mono font-medium tracking-wide uppercase mb-4">
            Start The Journey
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            Let’s create something <br />
            <span className="text-gradient">exceptional together.</span>
          </h2>
          <p className="text-brand-text-sec text-base sm:text-lg font-light leading-relaxed">
            Ready to elevate your branding, social feed, or thumbnail CTR? Reach out through any of our channels. We operate with world-class design standards and elite feedback loops.
          </p>
        </div>

        {/* Minimal Grid Coordinates Card */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Email Channel */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=draxxstudio42@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="group p-8 bg-brand-charcoal/50 border border-white/5 hover:border-brand-purple/20 hover:bg-brand-charcoal hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-300 rounded-2xl flex flex-col justify-between text-left focus:outline-none focus:border-brand-purple/30"
          >
            <div className="space-y-6">
              <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple w-12 h-12 flex items-center justify-center transition-colors group-hover:bg-brand-purple/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white mb-1">Direct Email</h3>
                <p className="text-[#a5a5a5] text-sm">draxxstudio42@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-white/50 group-hover:text-brand-purple transition-colors mt-8">
              <span>SEND EMAIL</span>
              <ArrowUpRight className="w-4 h-4 translate-y-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* Instagram Channel */}
          <a
            href="https://www.instagram.com/draxxstudio_/"
            target="_blank"
            rel="noreferrer"
            className="group p-8 bg-brand-charcoal/50 border border-white/5 hover:border-brand-purple/20 hover:bg-brand-charcoal hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-300 rounded-2xl flex flex-col justify-between text-left focus:outline-none focus:border-brand-purple/30"
          >
            <div className="space-y-6">
              <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple w-12 h-12 flex items-center justify-center transition-colors group-hover:bg-brand-purple/20">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white mb-1">Instagram</h3>
                <p className="text-[#a5a5a5] text-sm">@draxxstudio_</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-white/50 group-hover:text-brand-purple transition-colors mt-8">
              <span>VIEW PROFILE</span>
              <ArrowUpRight className="w-4 h-4 translate-y-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* LinkedIn Channel */}
          <a
            href="https://linkedin.com/in/draxx-studio-165b19414/"
            target="_blank"
            rel="noreferrer"
            className="group p-8 bg-brand-charcoal/50 border border-white/5 hover:border-brand-purple/20 hover:bg-brand-charcoal hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all duration-300 rounded-2xl flex flex-col justify-between text-left focus:outline-none focus:border-brand-purple/30"
          >
            <div className="space-y-6">
              <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple w-12 h-12 flex items-center justify-center transition-colors group-hover:bg-brand-purple/20">
                <Linkedin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white mb-1">LinkedIn</h3>
                <p className="text-[#a5a5a5] text-sm">DRAXX Studio</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-white/50 group-hover:text-brand-purple transition-colors mt-8">
              <span>GET CONNECTED</span>
              <ArrowUpRight className="w-4 h-4 translate-y-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>

        </div>

        {/* Curation Notice Desk */}
        <div className="max-w-4xl mx-auto mt-12 p-6 bg-brand-black/40 border border-white/5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-purple/10 rounded-lg text-brand-purple">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-wider text-[#666] uppercase">Availability status</div>
              <p className="text-white text-xs font-light mt-0.5">Typically replies within 24 hours</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-brand-text-sec">
            <span className="h-2 w-2 rounded-full bg-brand-purple animate-ping shrink-0" />
            <span>TYPICALLY REPLIES WITHIN 24 HOURS</span>
          </div>
        </div>

      </div>
    </section>
  );
}
