'use client';

import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { CULINARY_FAQS, FaqCategory, searchFaqs } from '../lib/faqData';

export default function CustomerFAQ() {
  const [openId, setOpenId] = useState<string | null>(CULINARY_FAQS[0]?.id ?? null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | FaqCategory>('all');

  const filtered = searchFaqs(search, category);

  return (
    <section id="faq" className="py-24 bg-charcoal-near text-cream border-t border-cream/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-bold uppercase tracking-wider mb-3 border border-gold/30">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Clarity & Answers</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-cream font-bold">
            Frequently Asked <span className="italic text-gold font-normal">Questions</span>
          </h2>
          <p className="text-xs text-cream/70 mt-2">
            Everything you need to know about our sourcing, dum technique, and delivery in Karur.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-cream/40 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Filter by question, ingredient, or delivery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-charcoal-deep border border-cream/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-cream placeholder-cream/40 focus:outline-none focus:border-gold"
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'craft', 'halal', 'ordering'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border transition ${
                  category === cat
                    ? 'bg-gold text-charcoal-pure border-gold font-bold shadow'
                    : 'bg-charcoal-deep border-cream/10 text-cream/70 hover:border-cream/20'
                }`}
              >
                {cat === 'all' ? 'All Questions' : cat === 'craft' ? 'Culinary Craft' : cat === 'halal' ? 'Halal Trust' : 'Ordering & Delivery'}
              </button>
            ))}
          </div>
        </div>

        {/* Questions Accordion */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-cream/50 bg-charcoal-deep rounded-2xl border border-cream/10">
              No questions found matching your search. Have a question? Reach us directly on WhatsApp!
            </div>
          ) : (
            filtered.map((faq) => {
              const isExpanded = openId === faq.id;
              return (
                <div key={faq.id} className="rounded-2xl bg-charcoal-deep/80 border border-cream/10 p-5 transition-all">
                  <button
                    onClick={() => setOpenId(isExpanded ? null : faq.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between text-left font-serif text-base sm:text-lg text-cream focus:outline-none"
                  >
                    <span className="font-semibold">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <p className="mt-3 text-xs sm:text-sm text-cream/80 font-light leading-relaxed border-t border-cream/10 pt-3">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
