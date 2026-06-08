/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, ArrowUpRight, X, ChevronRight, CheckCircle2, Calendar, Folder, User } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openCaseStudy = (project: Project) => {
    setSelectedProject(project);
    // Lock scroll on body when modal is open
    document.body.style.overflow = 'hidden';
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="py-24 md:py-32 bg-brand-black border-b border-white/5 relative">
      {/* Background neon flares */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-10 w-80 h-80 bg-brand-violet/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-purple/15 border border-brand-purple/30 text-brand-purple rounded-full text-xs font-mono font-medium tracking-wide uppercase mb-4 animate-pulse-slow">
              Curated Showcase
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              Featured Case Studies of <span className="text-gradient">Raw Impact</span>
            </h2>
          </div>
          <p className="text-brand-text-sec text-base font-light md:max-w-md leading-relaxed">
            Take a look beneath the surface. Real challenges solved through meticulous visual craft, custom grid geometries, and tactical luxury branding systems.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              id={`project-card-${project.id}`}
              key={project.id}
              className="group relative flex flex-col bg-brand-charcoal/40 border border-white/5 hover:border-brand-purple/20 transition-all duration-300 rounded-2xl overflow-hidden shadow-2xl h-full"
            >
              {/* Image Preview Container */}
              <div className="relative overflow-hidden aspect-[4/3] w-full bg-brand-black border-b border-white/5">
                {/* Overlay layer */}
                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                
                <img
                  src={project.coverImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Floating Tag */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-brand-black/85 border border-white/10 rounded-lg text-[10px] font-mono tracking-wider uppercase text-brand-text-sec">
                  {project.industry}
                </div>
              </div>

              {/* Text Padding */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Heading details */}
                <h3 className="font-display font-bold text-xl text-white tracking-tight mb-2 group-hover:text-brand-purple transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-brand-text-sec text-sm font-light leading-relaxed mb-6 flex-grow line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies used chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-white/5 text-white/60 font-mono text-[10px] tracking-wide rounded border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Case Study Bottom Trigger */}
                <button
                  onClick={() => openCaseStudy(project)}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-brand-charcoal border border-white/8 rounded-xl text-xs font-display font-bold tracking-widest text-white group-hover:text-brand-black group-hover:bg-white transition-all duration-300 cursor-pointer"
                >
                  <span>VIEW CASE STUDY</span>
                  <ArrowUpRight className="w-4 h-4 translate-y-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Project Case Study Detail Overlay / Card Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-black/95 backdrop-blur-xl flex justify-center items-start py-8 px-4 sm:px-6">
            
            {/* Modal Body Container */}
            <div className="w-full max-w-4xl bg-brand-charcoal border border-white/10 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)] animate-slide-up relative mt-4">
              
              {/* Close Button Anchor */}
              <button
                onClick={closeCaseStudy}
                className="absolute top-6 right-6 p-3 bg-brand-black/60 hover:bg-brand-purple border border-white/10 rounded-full text-white transition-all duration-300 z-30 cursor-pointer focus:outline-none"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Large Cover Hero */}
              <div className="relative aspect-[16/9] w-full bg-brand-black">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-black/30 z-10" />
                <img
                  src={selectedProject.coverImage}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Headline in Image */}
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20 max-w-2xl">
                  <span className="px-3 py-1 bg-brand-purple text-white rounded-lg text-xs font-mono tracking-wider uppercase mb-3 inline-block">
                    {selectedProject.industry}
                  </span>
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
                    {selectedProject.title}
                  </h1>
                  <p className="text-white/80 text-sm md:text-base font-light mt-2">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Content Space */}
              <div className="p-6 md:p-10 space-y-12">
                
                {/* Meta details list */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-white/8 bg-brand-black/35 rounded-xl px-5">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-brand-text-sec flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-brand-purple" /> Client Name
                    </div>
                    <div className="text-sm font-semibold text-white">{selectedProject.client}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-brand-text-sec flex items-center gap-1">
                      <Folder className="w-3.5 h-3.5 text-brand-purple" /> Category
                    </div>
                    <div className="text-sm font-semibold text-white">{selectedProject.industry}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-brand-text-sec flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-purple" /> Launch Date
                    </div>
                    <div className="text-sm font-semibold text-white">{selectedProject.year}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-brand-text-sec flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-brand-purple" /> Tech Suite
                    </div>
                    <div className="text-sm font-semibold text-white-70 cursor-help" title={selectedProject.technologies.join(', ')}>
                      {selectedProject.technologies[0]} & More
                    </div>
                  </div>
                </div>

                {/* Adaptive Case Study Content Display */}
                {selectedProject.overview ? (
                  /* Custom rich case study style for the Luxury Watch Campaign */
                  <div className="space-y-12">
                    {/* 1. Overview */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-1 bg-brand-purple rounded" />
                        <h3 className="font-display font-semibold text-xl text-white">Overview</h3>
                      </div>
                      <p className="text-brand-text-sec text-base leading-relaxed font-light">
                        {selectedProject.overview}
                      </p>
                    </div>

                    {/* 2. Design Objective & 3. Creative Approach in dynamic grid */}
                    {(selectedProject.designObjective || selectedProject.creativeApproach) && (
                      <div className={`grid grid-cols-1 ${selectedProject.designObjective && selectedProject.creativeApproach ? 'md:grid-cols-2' : 'grid-cols-1'} gap-8 pt-4 border-t border-white/5`}>
                        {selectedProject.designObjective && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <div className="h-5 w-1 bg-brand-purple rounded" />
                              <h3 className="font-display font-semibold text-xl text-white">Design Objective</h3>
                            </div>
                            <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                              {selectedProject.designObjective}
                            </p>
                          </div>
                        )}

                        {selectedProject.creativeApproach && (
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <div className="h-5 w-1 bg-brand-purple rounded" />
                              <h3 className="font-display font-semibold text-xl text-white">Creative Approach</h3>
                            </div>
                            <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                              {selectedProject.creativeApproach}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 4. Key Design Elements */}
                    {selectedProject.keyDesignElements && (
                      <div className="space-y-6 pt-4 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="h-5 w-1 bg-brand-purple rounded" />
                          <h3 className="font-display font-semibold text-xl text-white">Key Design Elements</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {selectedProject.keyDesignElements.map((element, idx) => (
                            <div key={idx} className="p-5 bg-brand-black/40 border border-white/5 rounded-xl relative overflow-hidden group">
                              <span className="absolute top-4 right-4 text-brand-purple/10 text-5xl font-mono font-black select-none">
                                0{idx + 1}
                              </span>
                              <h4 className="font-display font-bold text-white text-base mb-2">{element.title}</h4>
                              <p className="text-brand-text-sec text-xs leading-relaxed font-light">{element.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5. Final Outcome */}
                    {selectedProject.finalOutcome && (
                      <div className="p-8 bg-brand-black/80 border border-white/8 rounded-xl space-y-4">
                        <div className="flex items-center gap-2 text-brand-purple">
                          <CheckCircle2 className="w-5 h-5" />
                          <span className="font-display font-bold tracking-wider text-[11px] uppercase">Final Outcome</span>
                        </div>
                        <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                          {selectedProject.finalOutcome}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Standard original layout for other projects */
                  <div className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      <div className="md:col-span-12">
                        <h3 className="font-display font-bold text-xl text-white mb-3">Project Summary</h3>
                        <p className="text-brand-text-sec text-base leading-relaxed font-light">
                          {selectedProject.description}
                        </p>
                      </div>

                      <div className="md:col-span-6 space-y-3">
                        <h4 className="font-display font-bold text-lg text-white border-b border-white/10 pb-2">The Challenge</h4>
                        <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                          {selectedProject.challenge}
                        </p>
                      </div>

                      <div className="md:col-span-6 space-y-3">
                        <h4 className="font-display font-bold text-lg text-white border-b border-brand-purple/20 pb-2">The Solution</h4>
                        <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>

                    {/* Original Crafting Process Steps */}
                    <div className="space-y-6">
                      <h3 className="font-display font-bold text-xl text-white">Our Meticulous Process</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {selectedProject.processSteps.map((step, idx) => (
                          <div key={idx} className="p-5 bg-brand-black/40 border border-white/5 rounded-xl relative overflow-hidden group">
                            <div className="absolute top-4 right-4 text-brand-purple/15 text-5xl font-mono font-black select-none">
                              0{idx+1}
                            </div>
                            <h4 className="font-display font-bold text-white text-base mb-2">{step.title}</h4>
                            <p className="text-brand-text-sec text-xs leading-relaxed font-light">{step.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Outcome & Impact */}
                    <div className="p-8 bg-brand-black/80 border border-white/8 rounded-xl space-y-4">
                      <div className="flex items-center gap-2 text-brand-purple">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-display font-bold tracking-wider text-[11px] uppercase">Final Results & Client Outcome</span>
                      </div>
                      <p className="text-brand-text-sec text-sm leading-relaxed font-light">
                        {selectedProject.outcome}
                      </p>
                    </div>
                  </div>
                )}

                {/* Sticky Action Footer */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-white/8">
                  <div className="text-xs font-mono text-brand-text-sec text-center sm:text-left">
                    Intrigued by this work? Let's discuss a solution tailored for your team.
                  </div>
                  <button
                    onClick={() => {
                        closeCaseStudy();
                        // Scroll to contact form
                        const element = document.getElementById('contact');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                    }}
                    className="px-6 py-3 bg-brand-purple text-white text-xs font-display font-bold tracking-widest rounded-lg hover:bg-brand-violet transition-colors cursor-pointer"
                  >
                    INITIATE COLLABORATION
                  </button>
                </div>

              </div>
            </div>
            
          </div>
        )}
      </div>
    </section>
  );
}
