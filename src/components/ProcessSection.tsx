import React, { useState } from 'react';
import { designProcessStages } from '../data/processData';
import type { ProcessStage } from '../types';
import { Check, Clock, ChevronRight, ChevronLeft } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStage: ProcessStage = designProcessStages[activeStepIndex];

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] relative border-t border-[#DCD3C5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#DCD3C5]">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Section 05 &bull; Architectural Methodology</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              Design Process &amp; Execution
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-sm">
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed">
              A transparent, structured sequence from initial brief to key handover, site supervision, and final styling.
            </p>
          </div>
        </div>

        {/* Sequential Architectural Step Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {designProcessStages.map((stage, idx) => {
            const isActive = idx === activeStepIndex;
            const isCompleted = idx < activeStepIndex;

            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 text-left transition-all duration-200 border-t-2 relative focus:outline-none rounded-xs shadow-2xs ${
                  isActive
                    ? 'border-[#B46B4E] bg-[#26201C] text-[#FAF8F5]'
                    : isCompleted
                    ? 'border-[#686F58] bg-white text-[#26201C] hover:bg-white/80'
                    : 'border-[#DCD3C5] bg-white/50 text-[#26201C]/60 hover:text-[#26201C] hover:border-[#26201C]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? 'text-[#B46B4E]' : 'text-[#686F58]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <Clock
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#DCD3C5]' : 'text-[#686F58]'
                    }`}
                  />
                </div>
                <div
                  className={`font-serif text-base sm:text-lg font-normal leading-tight ${
                    isActive ? 'text-[#FAF8F5]' : 'text-[#26201C]'
                  }`}
                >
                  {stage.title}
                </div>
                <div
                  className={`text-[10px] tracking-wider uppercase font-sans mt-1.5 ${
                    isActive ? 'text-[#DCD3C5]/80' : 'text-[#26201C]/60'
                  }`}
                >
                  {stage.duration}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Stage Showcase Pane */}
        <div className="bg-white border border-[#DCD3C5] p-7 sm:p-10 md:p-12 relative shadow-xs rounded-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Stage Description & Narrative */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#686F58]">
                <span className="font-mono text-[#B46B4E] font-bold">{activeStage.step}</span>
                <span>/</span>
                <span>Phase Methodology</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#26201C] font-light">
                {activeStage.title}
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#26201C]/80 font-light leading-relaxed">
                {activeStage.description}
              </p>

              <div className="pt-2 flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#686F58]">
                <Clock className="w-3.5 h-3.5 text-[#B46B4E]" />
                <span>Estimated Duration: {activeStage.duration}</span>
              </div>
            </div>

            {/* Stage Deliverables Box */}
            <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#DCD3C5] p-5 sm:p-6 space-y-3.5 rounded-xs">
              <h4 className="text-xs uppercase font-sans tracking-wider text-[#26201C] font-semibold flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
                <span>Key Milestones &amp; Deliverables</span>
              </h4>

              <ul className="space-y-2.5">
                {activeStage.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-[#26201C]/85">
                    <Check className="w-3.5 h-3.5 text-[#B46B4E] mt-0.5 shrink-0" />
                    <span className="font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navigation Prev/Next Step buttons */}
          <div className="mt-8 pt-5 border-t border-[#DCD3C5] flex items-center justify-between">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center space-x-1 text-xs tracking-wider uppercase font-sans text-[#26201C] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[#B46B4E] transition-colors font-medium"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Phase</span>
            </button>

            <span className="text-xs font-mono text-[#686F58]">
              Phase {activeStepIndex + 1} of {designProcessStages.length}
            </span>

            <button
              type="button"
              disabled={activeStepIndex === designProcessStages.length - 1}
              onClick={() => setActiveStepIndex((prev) => Math.min(designProcessStages.length - 1, prev + 1))}
              className="inline-flex items-center space-x-1 text-xs tracking-wider uppercase font-sans text-[#26201C] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[#B46B4E] transition-colors font-medium"
            >
              <span>Next Phase</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
