"use client";
import React, { useState } from "react";
import { Info, X } from "lucide-react";
import { DISH_NUTRITION, GRAIN_COMPARISON } from "../lib/nutrition";

export default function NutritionalInfoModal() {
  const [open, setOpen] = useState(false);
  const profiles = Object.entries(DISH_NUTRITION);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-[11px] font-mono text-cream/50 hover:text-gold-soft underline flex items-center space-x-1"
      >
        <Info className="w-3 h-3" />
        <span>Nutritional Estimates</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-near/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-charcoal-deep border border-cream/20 rounded-sm p-6 max-w-lg w-full text-cream shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close nutritional information"
              className="absolute top-4 right-4 text-cream/50 hover:text-cream"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-xl mb-1">Nutritional Information (Per Portion)</h3>
            <p className="text-[11px] text-cream/60 font-mono mb-4">
              {GRAIN_COMPARISON.seeragaSamba.grainName} • GI {GRAIN_COMPARISON.seeragaSamba.glycemicIndex} ({GRAIN_COMPARISON.seeragaSamba.stomachComfortRating})
            </p>
            <div className="space-y-3 font-mono text-xs">
              {profiles.map(([id, n]) => (
                <div key={id} className="p-3 bg-charcoal-warm/50 border border-cream/10 rounded-sm space-y-1.5">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-cream font-medium">{n.name}</span>
                    <span className="text-cream/50 text-[10px]">{n.servingGrams}g</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-gold-soft text-[11px]">
                    <span>{n.calories} kcal</span>
                    <span className="text-cream/40">•</span>
                    <span>P: {n.proteinGrams}g</span>
                    <span className="text-cream/40">•</span>
                    <span>C: {n.carbsGrams}g</span>
                    <span className="text-cream/40">•</span>
                    <span>F: {n.fatsGrams}g</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
