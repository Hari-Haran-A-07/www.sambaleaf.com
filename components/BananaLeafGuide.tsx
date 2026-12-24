'use client';

import React, { useState } from 'react';
import {
  Leaf,
  Droplets,
  UtensilsCrossed,
  Sparkles,
  HeartHandshake,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import {
  DINING_RITUAL_STEPS,
  RitualIconKey,
  getWrappedRitualIndex
} from '../lib/diningRitual';

const ICON_MAP: Record<RitualIconKey, React.ComponentType<{ className?: string }>> = {
  leaf: Leaf,
  droplets: Droplets,
  sparkles: Sparkles,
  utensils: UtensilsCrossed,
  heart: HeartHandshake
};

export default function BananaLeafGuide() {
  const [activeStep, setActiveStep] = useState(0);
  const current = DINING_RITUAL_STEPS[activeStep] || DINING_RITUAL_STEPS[0];
  const Icon = ICON_MAP[current.iconKey];

  return (
    <section className="py-20 bg-charcoal-pure border-t border-cream/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Leaf className="w-3.5 h-3.5" />
            <span>Sacred Culinary Heritage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-cream font-bold mb-4">
            The Banana Leaf Dining Ritual
          </h2>
          <p className="text-cream/70 text-sm leading-relaxed">
            Eating on an emerald plantain leaf is not merely dining — it is a centuries-old Tamil ritual that transforms taste, digestion, and celebration.
          </p>
        </div>

        {/* Step Carousel / Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-8">
          {DINING_RITUAL_STEPS.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              aria-pressed={activeStep === idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                activeStep === idx
                  ? 'bg-emerald-950/40 border-emerald-500 text-cream shadow-lg ring-1 ring-emerald-500/50'
                  : 'bg-charcoal-deep border-cream/10 text-cream/60 hover:border-cream/30'
              }`}
            >
              <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 mb-1">
                Step 0{s.step}
              </div>
              <div className="text-xs font-semibold font-serif truncate">{s.title}</div>
            </button>
          ))}
        </div>

        {/* Active Step Showcase */}
        <div className="bg-gradient-to-br from-charcoal-deep to-charcoal-near border border-emerald-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-3">
                Step {current.step} of {DINING_RITUAL_STEPS.length}
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-cream mb-1">
                {current.title}
              </h3>
              <div className="text-sm font-tamil text-gold mb-4">
                {current.tamilTitle}
              </div>
              <p className="text-cream/80 text-sm sm:text-base leading-relaxed mb-6">
                {current.desc}
              </p>
              <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-xl p-4 text-xs text-emerald-300/90 flex items-center gap-3 mb-6">
                <span className="font-bold text-emerald-400 uppercase tracking-wider shrink-0">Chef Tip:</span>
                <span>{current.tip}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => getWrappedRitualIndex(prev, -1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-charcoal-pure border border-cream/15 text-xs text-cream/80 hover:border-emerald-500/40 transition"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => getWrappedRitualIndex(prev, 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-xs text-emerald-300 hover:bg-emerald-500/30 transition font-semibold"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="w-full lg:w-72 h-64 bg-charcoal-pure/80 border border-emerald-500/20 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
                <Icon className="w-10 h-10 text-emerald-400" />
              </div>
              <div className="text-xs text-cream/40 uppercase tracking-widest font-semibold">Tamil Culinary Tradition</div>
              <div className="text-sm font-serif text-cream font-bold mt-1">Samba Leaf Authentic Way</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
