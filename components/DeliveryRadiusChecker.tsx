'use client';

import React, { useState } from 'react';
import { MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { formatINR } from '../lib/formatters';
import { findDeliveryZone, listAllZones, ZoneDetail } from '../lib/deliveryZones';
import { trackEvent } from '../lib/analytics';

export default function DeliveryRadiusChecker() {
  const [query, setQuery] = useState('');
  const [matchedZone, setMatchedZone] = useState<ZoneDetail | null>(null);
  const [notFound, setNotFound] = useState(false);
  const allZones = listAllZones();

  const runLookup = (rawQuery: string) => {
    if (!rawQuery.trim()) return;
    const found = findDeliveryZone(rawQuery);
    trackEvent('check_delivery_zone', {
      matched: Boolean(found),
      pincode: found?.pincode || 'unknown'
    });

    if (found) {
      setMatchedZone(found);
      setNotFound(false);
    } else {
      setMatchedZone(null);
      setNotFound(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(query);
  };

  return (
    <div className="bg-charcoal-deep border border-gold/30 rounded-3xl p-6 sm:p-8 text-cream my-10 shadow-2xl relative">
      <div className="flex items-center gap-2 text-gold mb-2">
        <MapPin className="w-5 h-5 text-gold" />
        <span className="text-xs uppercase font-bold tracking-widest text-gold">Karur Direct Dispatch Checker</span>
      </div>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-cream mb-2">
        Verify Your Karur Delivery Zone & Dispatch Time
      </h3>
      <p className="text-xs text-cream/70 mb-6">
        Enter your 6-digit Karur pincode (e.g. 639001, 639002, 639005) or neighborhood name:
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2 max-w-lg mb-3">
        <input
          type="text"
          aria-label="Karur pincode or neighborhood name"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setNotFound(false); }}
          placeholder="e.g. 639002 or Thanthonimalai"
          className="flex-1 bg-charcoal-near px-4 py-2.5 rounded-xl border border-cream/20 text-xs text-cream focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          className="px-5 py-2.5 bg-gold hover:bg-gold-light text-charcoal-pure text-xs font-bold uppercase rounded-xl transition shadow"
        >
          Verify
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {allZones.map((zone) => (
          <button
            key={zone.pincode}
            type="button"
            onClick={() => {
              setQuery(zone.pincode);
              runLookup(zone.pincode);
            }}
            className="px-2.5 py-1 rounded-lg bg-charcoal-near/80 border border-cream/10 hover:border-gold/40 text-[11px] font-mono text-cream/70 hover:text-gold transition"
          >
            {zone.pincode}
          </button>
        ))}
      </div>

      {matchedZone && (
        <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl text-xs text-emerald-300 space-y-2 mt-4 animate-fadeIn">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-400">
            <CheckCircle className="w-4 h-4" />
            <span>Direct Coverage: {matchedZone.area} ({matchedZone.pincode})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-emerald-500/20 text-cream/80">
            <div>
              <span className="text-cream/50 block">Est. Thermal Transit:</span>
              <span className="font-bold text-cream">{matchedZone.timeEstimate}</span>
            </div>
            <div>
              <span className="text-cream/50 block">Delivery Fee:</span>
              <span className="font-bold text-gold">
                {matchedZone.deliveryFee === 0 ? 'FREE' : formatINR(matchedZone.deliveryFee)}
              </span>
              <span className="text-[10px] text-cream/40 ml-1">
                (Free on orders {formatINR(matchedZone.freeDeliveryThreshold)}+)
              </span>
            </div>
            <div>
              <span className="text-cream/50 block">Fulfilled From:</span>
              <span className="font-bold text-cream truncate block">{matchedZone.hub}</span>
            </div>
          </div>
        </div>
      )}

      {notFound && (
        <div className="p-4 bg-amber-950/40 border border-amber-500/40 rounded-2xl text-xs text-amber-300 flex items-start gap-2.5 mt-4">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
          <div>
            <div className="font-bold text-amber-300">Outer Karur Area Detected</div>
            <div className="text-cream/70 text-[11px] mt-0.5">
              We deliver to outer Karur districts (Velur, Paramathi, Aravakurichi) for pre-booked bulk handis (10+ portions). Please confirm route with our WhatsApp dispatch pilot!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
