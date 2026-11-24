import React, { useEffect, useState } from 'react';
import { getPublishedMaterials } from '../services/materialsService';
import { materialPalette } from '../data/materialsData';
import type { MaterialItem } from '../types';

export const MaterialsSection: React.FC = () => {
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);

  useEffect(() => {
    let mounted = true;
    const loadMaterials = async () => {
      try {
        const live = await getPublishedMaterials();
        if (mounted) {
          if (live && live.length > 0) {
            setMaterials(live);
            setSelectedMaterial(live[0]);
          } else {
            setMaterials(materialPalette);
            setSelectedMaterial(materialPalette[0]);
          }
        }
      } catch (err) {
        console.warn('Could not load live materials:', err);
        if (mounted) {
          setMaterials(materialPalette);
          setSelectedMaterial(materialPalette[0]);
        }
      }
    };
    loadMaterials();
    window.addEventListener('kk_materials_updated', loadMaterials);
    return () => {
      mounted = false;
      window.removeEventListener('kk_materials_updated', loadMaterials);
    };
  }, []);

  const displayMaterials = materials.length > 0 ? materials : materialPalette;
  const activeMaterial = selectedMaterial || displayMaterials[0];

  return (
    <section id="materials" className="py-24 sm:py-32 bg-[#F4EFE6] text-[#26201C] relative overflow-hidden border-t border-[#DCD3C5]">
      {/* Subtle Plaster Grain Texture */}
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#DCD3C5]">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Section 04 &bull; Tactile Material Library</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              Beauty in honest, tactile materials.
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-md">
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed">
              Curated from our studio sample trays. Every natural stone slab, wire-brushed oak plank, and loose-weave linen is selected to age with grace and dignity.
            </p>
          </div>
        </div>

        {/* Tactile Material Board: Left Swatches Grid + Right Active Monograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Material Swatches Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {displayMaterials.map((mat, idx) => {
              const isSelected = activeMaterial?.id === mat.id;

              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setSelectedMaterial(mat)}
                  className={`group text-left p-3 border transition-all duration-300 rounded-xs ${
                    isSelected
                      ? 'border-[#B46B4E] bg-white shadow-md ring-1 ring-[#B46B4E]'
                      : 'border-[#DCD3C5] hover:border-[#26201C]/40 bg-white/70'
                  }`}
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-[#DCD3C5]/40 border border-[#DCD3C5] mb-2.5 rounded-xs">
                    {mat.image ? (
                      <img
                        src={mat.image}
                        alt={mat.name}
                        loading="lazy"
                        className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-104 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-[#26201C]/40 font-mono">
                        SAMPLE 0{idx + 1}
                      </div>
                    )}
                    <span className="absolute bottom-1 right-1 text-[9px] font-mono text-[#FAF8F5] bg-[#26201C]/80 px-1 rounded-2xs">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-serif text-sm sm:text-base text-[#26201C] font-normal group-hover:text-[#B46B4E] transition-colors line-clamp-1">
                    {mat.name}
                  </h4>
                  <p className="text-[10px] uppercase font-sans text-[#686F58] tracking-wider line-clamp-1 mt-0.5 font-medium">
                    {mat.category}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Tactile Monograph for Selected Swatch */}
          {activeMaterial && (
            <div className="lg:col-span-5 bg-white border border-[#DCD3C5] p-7 sm:p-9 space-y-6 shadow-sm rounded-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#DCD3C5]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#B46B4E] font-medium">
                  {activeMaterial.category}
                </span>
                {activeMaterial.finish && (
                  <span className="text-[10px] font-mono text-[#26201C]/60 uppercase">
                    {activeMaterial.finish}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-light">
                  {activeMaterial.name}
                </h3>
                {activeMaterial.tactileDescription && (
                  <p className="font-sans text-xs sm:text-sm text-[#26201C]/80 font-light leading-relaxed mt-3">
                    {activeMaterial.tactileDescription}
                  </p>
                )}
              </div>

              {activeMaterial.designRole && (
                <div className="space-y-1.5 pt-3 border-t border-[#DCD3C5]">
                  <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-semibold block">
                    Architectural Application
                  </span>
                  <p className="text-xs text-[#26201C]/85 font-light leading-relaxed">
                    {activeMaterial.designRole}
                  </p>
                </div>
              )}

              {activeMaterial.pairingNotes && (
                <div className="space-y-1.5 pt-3 border-t border-[#DCD3C5]">
                  <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-semibold block">
                    Harmonising Material Pairings
                  </span>
                  <p className="text-xs text-[#26201C]/75 font-light italic leading-relaxed">
                    {activeMaterial.pairingNotes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
