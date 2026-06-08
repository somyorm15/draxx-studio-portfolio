/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Compass, Image, Smartphone, Layers, Package, ArrowRight, Paintbrush, Type, Palette, X, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';
import { services } from '../data';

const IconMap: { [key: string]: any } = {
  Sparkles: Sparkles,
  Compass: Compass,
  Image: Image,
  Smartphone: Smartphone,
  Layers: Layers,
  Package: Package,
  Paintbrush: Paintbrush,
  Type: Type,
  Palette: Palette,
};

// Rich descriptive details for the services modal
const serviceDetails: { [key: string]: { valueProp: string; process: string[]; deliverable: string } } = {
  'thumbnail-design': {
    valueProp: 'We create ultra-high-converting, professional thumbnails that turn random scroll streams into loyal subscribers. By utilizing premium custom 3D lighting assets, tailored visual angles, and balanced graphic contrast, our layouts consistently double or triple historical CTR.',
    process: [
      'Deconstructing content hook vectors to find optimal visual frames.',
      'Integrating custom 3D scene elements or character posing.',
      'Surgical visual sharpening and color styling for extreme feed pop.'
    ],
    deliverable: 'High-DPI optimized WebP and PNG thumbnail designs, master source Photoshop files, and custom character backdrop setups.'
  },
  'graphic-design': {
    valueProp: 'World-class vector assets, high-contrast layouts, and clean print/digital collaterals optimized for branding weight. We apply mathematical grid discipline to elevate layout design from amateur template structure into an artistic brand benchmark.',
    process: [
      'Building pristine grid canvases following golden ratio geometry rules.',
      'Developing customizable and scalable modern vector files.',
      'Arranging physical print spec sheets, paper types, and mockups.'
    ],
    deliverable: 'Fully scalable vector files (AI, SVG, PDF), print-ready files with crop guidelines, and master presentation layouts.'
  },
  'visual-storytelling': {
    valueProp: 'We shape complex business strategies into cohesive visual narratives that command immediate audience belief. By removing unneeded noise and prioritizing raw design truth, our visuals convey your studio story with deep luxury weight.',
    process: [
      'Performing brand communication audits to trace core values.',
      'Deconstructing complex technical features into intuitive charts.',
      'Crafting cohesive editorial visual sets for brand releases.'
    ],
    deliverable: 'Immersive brand storyline presentations, high-fidelity corporate graphics, and custom editorial layout files.'
  },
  'typography': {
    valueProp: 'Typography is the soul of brand premium identity. We select and calibrate customized font pair combinations, fine-tune kerning details, and build layout hierarchies that convey raw security and upscale design authority.',
    process: [
      'Sourcing rare boutique fonts or tailoring custom logotype letterings.',
      'Establishing rigid styling hierarchies (Display, Title, Body, Mono).',
      'Configuring responsive font-sizes for cross-system design.'
    ],
    deliverable: 'A structured typography style playbook, custom geometric wordmark vector files, and responsive web integration codes.'
  },
  'color-theory': {
    valueProp: 'Color shapes instant sub-conscious brand value and human emotion. We conduct scientific, eye-safe palette curation that highlights elegance, ensures excellent layout readability contrast, and triggers high retention.',
    process: [
      'Studying brand sensory terms and target demographic groups.',
      'Formulating rigorous hexadecimal palettes (Core, Accent, Background).',
      'Verifying contrast criteria against high-level luxury accessibility norms.'
    ],
    deliverable: 'A custom brand swatch deck, responsive color asset guides, and full light/dark transition token sets.'
  },
  'social-media-design': {
    valueProp: 'We design custom profile kits, banner suites, and post templates that foster immediate organic credibility and growth. Our templates establish supreme premium consistency across all marketing feeds without looking repetitive.',
    process: [
      'Drafting structured layouts matching primary aspect metrics.',
      'Engineering easy-to-update vector templates in Figma or Photoshop.',
      'Coordinating background details and glow borders to tie stories together.'
    ],
    deliverable: 'Fully editable Figma team files, standard PNG asset arrays, and cohesive digital profile banners.'
  }
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const openServiceModal = (service: Service) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeServiceModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-charcoal/30 border-b border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-violet/10 border border-brand-violet/20 text-brand-violet rounded-full text-xs font-mono font-medium tracking-wide uppercase mb-4">
            Our Expertise
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6">
            Refined Services for <span className="text-gradient">Discerning Brands</span>
          </h2>
          <p className="text-brand-text-sec text-base sm:text-lg font-light leading-relaxed">
            We operate at the highest standards of physical and digital execution, eliminating amateur design noise. 
            We focus exclusively on creating layouts that generate immediate financial value.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => {
            const IconComponent = IconMap[service.iconName] || Sparkles;
            return (
              <button
                id={`service-card-${service.id}`}
                key={service.id}
                onClick={() => openServiceModal(service)}
                className="group relative p-8 bg-brand-charcoal/60 border border-white/5 rounded-2xl transition-all duration-400 ease-out hover:-translate-y-2 hover:border-brand-purple/20 hover:bg-brand-charcoal hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-left cursor-pointer focus:outline-none focus:border-brand-purple/40"
              >
                {/* Glowing border outline effect */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-purple to-brand-violet opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />

                {/* Card Icon Header */}
                <div className="relative mb-6">
                  {/* Backdrop blur orb */}
                  <div className="absolute -inset-2 bg-brand-purple/20 rounded-xl blur-lg scale-50 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  {/* Icon wrapper */}
                  <div className="relative w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white group-hover:text-brand-purple group-hover:border-brand-purple/30 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight group-hover:text-brand-purple transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-brand-text-sec text-sm leading-relaxed font-light mb-6">
                  {service.description}
                </p>

                {/* Learn More Line Indicator */}
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider text-white/50 group-hover:text-brand-purple transition-all duration-300 mt-auto">
                  <span>DISCOVER DEPTH</span>
                  <ArrowRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Service Info Modal Overlay */}
      {selectedService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-black/95 backdrop-blur-xl flex justify-center items-center py-8 px-4 sm:px-6">
          <div className="w-full max-w-2xl bg-brand-charcoal border border-white/10 rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.95)] animate-slide-up relative p-6 md:p-10 space-y-8">
            
            {/* Close Button Anchor */}
            <button
              onClick={closeServiceModal}
              className="absolute top-6 right-6 p-2 bg-brand-black/60 hover:bg-brand-purple border border-white/10 rounded-full text-white transition-all duration-300 cursor-pointer focus:outline-none"
              aria-label="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Service Header */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-purple/20 border border-brand-purple/30 rounded-xl text-brand-purple">
                {(() => {
                  const Icon = IconMap[selectedService.iconName] || Sparkles;
                  return <Icon className="w-6 h-6" />;
                })()}
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-brand-purple uppercase">
                  Service Specialization
                </span>
                <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-none mt-1">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Core Value Proposition */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#777] uppercase border-b border-white/5 pb-2">
                Value Proposition
              </h4>
              <p className="text-brand-text-sec text-base md:text-lg font-light leading-relaxed">
                {serviceDetails[selectedService.id]?.valueProp || selectedService.description}
              </p>
            </div>

            {/* Step execution */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#777] uppercase border-b border-white/5 pb-2">
                Execution Sequence
              </h4>
              <ul className="space-y-3">
                {(serviceDetails[selectedService.id]?.process || []).map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex h-5 w-5 rounded-full bg-brand-purple/20 text-brand-purple text-[10px] font-mono font-bold items-center justify-center mt-1 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-brand-text-sec text-sm leading-relaxed font-light">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Standard Deliverable Output */}
            <div className="p-5 bg-brand-black/50 border border-white/8 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-brand-purple">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
                  Contract Deliverable Standard
                </span>
              </div>
              <p className="text-brand-text-sec text-xs leading-relaxed font-light">
                {serviceDetails[selectedService.id]?.deliverable || 'Full production project files, vector files, high-fidelity exports, and a tailored visual documentation folder.'}
              </p>
            </div>

            {/* Action Bottom Call */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-white/8">
              <span className="text-xs font-mono text-brand-text-sec text-center sm:text-left">
                Need premium execution for {selectedService.title}?
              </span>
              <button
                onClick={() => {
                  closeServiceModal();
                  const target = document.getElementById('contact');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-5 py-3.5 bg-white text-brand-black hover:bg-brand-purple hover:text-white text-xs font-display font-medium tracking-widest uppercase rounded-xl transition-all font-bold cursor-pointer"
              >
                SELECT SERVICE
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
