/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, CheckCircle2 } from 'lucide-react';
import { processes } from '../data';

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-brand-charcoal/10 border-b border-white/5 relative overflow-hidden">
      {/* Background visual effects */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-purple/10 border border-brand-purple/20 text-brand-purple rounded-full text-xs font-mono font-medium tracking-wide uppercase mb-4 animate-pulse-slow">
            Workflow Engine
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            A Five-Step Method to <span className="text-gradient">Absolute Certainty</span>
          </h2>
          <p className="text-brand-text-sec text-base sm:text-lg font-light leading-relaxed">
            We bypass high-stress guesswork and unaligned visual drafting. Our structured workflow balances intense strategic inquiry with elite design precision.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Centered Vertical Timeline Line */}
          <div className="absolute left-[20px] sm:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-purple via-brand-purple/50 to-brand-violet/10 sm:-translate-x-1/2">
            {/* Pulsating animated laser light moving along timeline line */}
            <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-transparent via-brand-violet to-transparent animate-[scroll-timeline_5s_linear_infinite] shadow-[0_0_15px_#A855F7]" />
          </div>

          <style>{`
            @keyframes scroll-timeline {
              0% { top: -10%; }
              100% { top: 110%; }
            }
          `}</style>

          {/* Timeline Cards */}
          <div className="space-y-12 sm:space-y-16">
            {processes.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={step.id}
                  className={`flex flex-col sm:flex-row items-start relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Badge Hub (Center Point) */}
                  <div className="absolute left-[11px] sm:left-1/2 w-5 h-5 rounded-full bg-brand-black border-2 border-brand-purple sm:-translate-x-1/2 top-1.5 flex items-center justify-center z-20 group">
                    <div className="w-1.5 h-1.5 bg-brand-purple rounded-full group-hover:scale-150 transition-transform duration-300 shadow-[0_0_8px_#7B4DFF]" />
                  </div>

                  {/* Left Column Spacer for desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Right Column Content Card */}
                  <div className="w-full sm:w-1/2 pl-10 sm:pl-0 sm:px-8">
                    <div className="p-6 md:p-8 bg-brand-charcoal/40 border border-white/5 hover:border-brand-purple/20 transition-all duration-400 rounded-2xl group relative shadow-xl hover:shadow-2xl">
                      
                      {/* Interactive decorative hover flare */}
                      <div className="absolute -top-3 right-6 px-3 py-0.5 bg-brand-charcoal border border-white/10 rounded-full text-[10px] font-mono tracking-wider uppercase text-brand-purple group-hover:border-brand-purple/30 group-hover:text-white transition-all duration-300">
                        {step.badge}
                      </div>

                      {/* Number badge */}
                      <div className="text-xl font-mono font-black text-brand-purple/30 mb-3 block">
                        PHASE {step.phase}
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                        {step.description}
                      </p>

                      {/* Process metrics indicator line */}
                      <div className="mt-6 flex items-center gap-2 text-xs font-mono text-white/40">
                        <CheckCircle2 className="w-4 h-4 text-brand-purple" />
                        <span>Quality Checked Gate</span>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
