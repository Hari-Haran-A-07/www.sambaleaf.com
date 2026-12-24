'use client';

import React, { useEffect, useState } from 'react';
import { Globe, Check } from 'lucide-react';
import {
  CURRENCIES,
  CurrencyCode,
  convertFromINR,
  getSupportedCurrencies,
  isSupportedCurrency
} from '../lib/currency';
import { getStoredItem, setStoredItem } from '../lib/storage';

const CURRENCY_STORAGE_KEY = 'sambaleaf_currency_v1';
const CURRENCY_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export default function CurrencySelector() {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('INR');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = getStoredItem<string>(CURRENCY_STORAGE_KEY, 'INR');
    if (isSupportedCurrency(saved)) {
      setSelectedCurrency(saved);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSelect = (code: CurrencyCode) => {
    setSelectedCurrency(code);
    setStoredItem(CURRENCY_STORAGE_KEY, code, CURRENCY_TTL_SECONDS);
    setIsOpen(false);
  };

  const sampleDishConverted = convertFromINR(280, selectedCurrency);

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select display currency for NRI gifting"
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream/5 hover:bg-cream/10 border border-cream/15 text-[11px] font-mono text-cream/70 hover:text-cream transition"
      >
        <Globe className="w-3.5 h-3.5 text-gold" />
        <span>{selectedCurrency} ({CURRENCIES[selectedCurrency].symbol.trim()})</span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div
            role="listbox"
            aria-label="Supported currencies"
            className="absolute right-0 mt-2 w-56 rounded-2xl bg-charcoal-deep border border-gold/40 shadow-2xl z-50 p-2 space-y-1"
          >
            <div className="px-3 py-1.5 border-b border-cream/10">
              <div className="text-[10px] uppercase font-bold tracking-wider text-gold">
                NRI &amp; International Gifting
              </div>
              <div className="text-[10px] text-cream/50 font-mono mt-0.5">
                ₹280 Chicken Biryani ≈ {sampleDishConverted.formatted}
              </div>
            </div>
            {getSupportedCurrencies().map((curr) => {
              const isSelected = selectedCurrency === curr.code;
              return (
                <button
                  key={curr.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(curr.code)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                    isSelected
                      ? 'bg-gold/15 text-gold font-bold'
                      : 'text-cream/70 hover:bg-charcoal-near hover:text-cream'
                  }`}
                >
                  <div>
                    <span className="font-semibold">{curr.code}</span>
                    <span className="text-[11px] text-cream/40 ml-1.5">({curr.name})</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-gold" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
