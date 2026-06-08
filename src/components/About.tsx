/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, Eye, Sparkles, Paintbrush, Layers, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden bg-brand-black border-b border-white/5">
      {/* Background glow filters */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-brand-violet/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1250px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Bold Statement Branding (Typography Panel with Zero Placeholder Images) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-purple/10 border border-brand-purple/20 text-brand-purple rounded-full text-xs font-mono font-medium tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Creative Design Studio
            </div>

            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.1]">
              Design That Makes <br/>
              Brands Impossible <br/>
              <span className="text-gradient">To Ignore.</span>
            </h2>

            {/* Premium structural info card */}
            <div className="p-6 bg-brand-charcoal/40 border border-white/5 rounded-2xl relative overflow-hidden shadow-2xl">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-tr from-brand-purple/5 to-transparent pointer-events-none" />
              <div className="flex gap-4 items-start">
                <div className="p-2 bg-brand-purple/20 border border-brand-purple/30 rounded-xl text-brand-purple shrink-0">
                  <Paintbrush className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-[#777] uppercase">Design Standard</div>
                  <p className="text-white text-xs sm:text-sm font-semibold tracking-wide mt-1">
                    Mathematical grid precision coupled with premium audience psychology.
                  </p>
                </div>
              </div>
            </div>

            {/* Layout details list */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/5 bg-brand-black/30">
                <div className="text-2xl font-bold text-white font-display">100%</div>
                <div className="text-[10px] font-mono tracking-wide text-[#666] uppercase mt-1">Surgical Focus</div>
              </div>
              <div className="p-4 rounded-xl border border-white/5 bg-brand-black/30">
                <div className="text-2xl font-bold text-white font-display">Custom</div>
                <div className="text-[10px] font-mono tracking-wide text-[#666] uppercase mt-1">Vector Craft</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Space (Clean, Two-Column Content Layout) */}
          <div className="lg:col-span-7 space-y-8 lg:pt-4">
            
            <div className="p-8 md:p-10 bg-brand-charcoal/20 border border-white/5 hover:border-white/10 transition-colors duration-300 rounded-3xl space-y-8 shadow-2xl">
              
              {/* About Us Card */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-1.5 bg-brand-purple rounded-full" />
                  <h3 className="font-display font-bold text-lg md:text-xl text-white tracking-tight">
                    About Us
                  </h3>
                </div>
                <p className="text-brand-text-sec text-base md:text-lg leading-relaxed font-light">
                  DRAXX Studio is a creative design studio focused on helping brands communicate more effectively through impactful visuals and thoughtful design.
                </p>
              </div>

              {/* What We Do Card */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2.5">
                  <div className="h-5 w-1.5 bg-brand-purple rounded-full" />
                  <h3 className="font-display font-bold text-lg md:text-xl text-white tracking-tight">
                    What We Do
                  </h3>
                </div>
                <p className="text-brand-text-sec text-base md:text-lg leading-relaxed font-light">
                  We create visual assets that help businesses build recognition, improve communication, and strengthen their brand presence across digital platforms.
                </p>
              </div>

              {/* Standard core capabilities bento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/5">
                <div className="p-5 rounded-xl bg-brand-black/40 border border-white/5">
                  <div className="flex items-center gap-3 mb-2.5">
                    <Target className="w-4 h-4 text-brand-purple" />
                    <h4 className="font-display font-bold text-white text-sm">Strategic Focus</h4>
                  </div>
                  <p className="text-[#888888] text-xs leading-relaxed font-light">
                    Every curve, color theme, and typographic layout serves a verified communication goal rather than passing trends.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-brand-black/40 border border-white/5">
                  <div className="flex items-center gap-3 mb-2.5">
                    <Layers className="w-4 h-4 text-brand-purple" />
                    <h4 className="font-display font-bold text-white text-sm">Design Quality</h4>
                  </div>
                  <p className="text-[#888888] text-xs leading-relaxed font-light">
                    We deliver clean vector alignments, eye-catching thumbnails, and balanced compositions designed to persist.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
