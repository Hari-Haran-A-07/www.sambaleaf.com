'use client';

import React, { useEffect, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import {
  CULINARY_GLOSSARY,
  GlossaryTerm,
  searchGlossaryTerms
} from '../lib/glossaryData';

export default function BiryaniGlossaryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm>(CULINARY_GLOSSARY[0]);

  const filteredTerms = searchGlossaryTerms(searchQuery);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-charcoal-near border border-cream/20 text-cream/70 hover:text-cream text-xs font-medium transition"
      >
        <BookOpen className="w-3.5 h-3.5 text-gold" />
        <span>Tamil Culinary Glossary</span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tamil culinary glossary"
          className="fixed inset-0 z-50 bg-charcoal-pure/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-charcoal-deep border border-gold/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] flex flex-col">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close culinary glossary"
              className="absolute top-5 right-5 text-cream/40 hover:text-cream"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-4 h-4 text-gold" />
              <span className="text-xs uppercase font-bold tracking-widest text-gold">Tradition Decoded</span>
            </div>
            <h3 className="text-2xl font-serif text-cream font-bold mb-2">
              The Sambaleaf Heritage Glossary
            </h3>
            <p className="text-xs text-cream/70 mb-4">
              Learn the authentic Tamil culinary terms that define genuine Dindigul-style biryani craft.
            </p>

            <div className="relative mb-5">
              <Search className="w-4 h-4 text-cream/40 absolute left-3 top-2.5" />
              <input
                type="text"
                aria-label="Search culinary glossary terms"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  const matches = searchGlossaryTerms(val);
                  if (matches.length > 0 && !matches.some((m) => m.term === activeTerm.term)) {
                    setActiveTerm(matches[0]);
                  }
                }}
                placeholder="Filter terms (e.g. Dum, Thalcha, Ustad)..."
                className="w-full bg-charcoal-near border border-cream/15 rounded-xl pl-9 pr-3 py-2 text-xs text-cream placeholder-cream/40 focus:outline-none focus:border-gold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 overflow-y-auto pr-1">
              {/* Term List */}
              <div className="sm:col-span-5 space-y-2">
                {filteredTerms.length === 0 ? (
                  <p className="text-xs text-cream/50 p-3 bg-charcoal-pure/40 rounded-xl border border-cream/10">
                    No matching heritage terms.
                  </p>
                ) : (
                  filteredTerms.map((t) => (
                    <button
                      key={t.term}
                      type="button"
                      onClick={() => setActiveTerm(t)}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                        activeTerm.term === t.term
                          ? 'bg-charcoal-near border-gold text-cream font-bold shadow'
                          : 'bg-charcoal-pure/50 border-cream/10 text-cream/70 hover:border-cream/20'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-serif">{t.term}</span>
                        <span className="text-[10px] font-tamil text-gold">{t.tamilTerm}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Term Detail */}
              <div className="sm:col-span-7 bg-charcoal-near/80 rounded-2xl p-5 border border-cream/10 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="text-xl font-serif font-bold text-cream">{activeTerm.term}</h4>
                    <span className="text-sm font-tamil text-gold">{activeTerm.tamilTerm}</span>
                  </div>
                  <div className="text-xs text-cream/40 font-mono mb-4">
                    Pronunciation: /{activeTerm.phonetic}/
                  </div>

                  <p className="text-cream/90 text-xs sm:text-sm leading-relaxed mb-4">
                    {activeTerm.definition}
                  </p>

                  <div className="p-3 rounded-xl bg-gold/10 border border-gold/20 text-xs text-gold/90">
                    <span className="font-bold">Culinary Lore: </span>
                    {activeTerm.culturalNote}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-cream/10 text-[10px] text-cream/40">
                  Documented from historical Dindigul Ustad kitchen oral history.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
