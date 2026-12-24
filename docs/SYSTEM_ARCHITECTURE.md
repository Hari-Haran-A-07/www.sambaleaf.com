# SAMBALEAF Engineering & Architecture Reference (v2.4)

## 1. System Vision & Technical Philosophy
SAMBALEAF is an ultra-fast, culturally authentic web experience crafted for Dindigul-style Seeraga Samba Dum Biryani in Karur, Tamil Nadu. It blends culinary reverence with modern web performance (Next.js 14 App Router, TypeScript, Tailwind CSS, Web Audio API).

## 2. Component Hierarchy & Flow

```mermaid
graph TD
  Layout[RootLayout / Metadata / SEO JSON-LD] --> Providers[StoreProvider / I18nProvider]
  Providers --> Header[Global Header / Status / Currency / Royal Club]
  Providers --> MainView[App Page / Cinematic Entrance]
  MainView --> Hero[Cinematic Hero & Steam Canvas]
  MainView --> KitchenMonitor[Live Hearth & Batch Monitor]
  MainView --> Menu[Four Dish Menu & Combo Builder]
  MainView --> Story[Seeraga Samba Heritage & Dindigul Way]
  MainView --> Culture[Banana Leaf Guide & Culinary Pairings]
  MainView --> Calculator[Feast & Bulk Catering Calculator]
  MainView --> Delivery[Karur Pincode Delivery Matrix]
  MainView --> Order[OrderBuilder & Direct WhatsApp Dispatch]
  Providers --> Drawers[CartDrawer / AdminDrawer / Modals]
  Providers --> Audio[Web Audio Ambience Synthesizer]
```

## 3. Modular Domain Libraries (`lib/`)
- **`lib/siteConfig.ts`**: Centralized brand identity, Karur contact lines, address, geo coordinates, and operating hours.
- **`lib/orderPricing.ts` & `lib/coupons.ts`**: Server-authoritative menu pricing, best-available promo code selection (`getBestCoupon`), and delivery fee totals.
- **`lib/deliveryZones.ts` & `lib/hubs.ts`**: Karur postal zone validation (`findDeliveryZone`), threshold fees, and nearest pickup hub lookup (`getPickupHubByPincode`).
- **`lib/kitchenSchedule.ts`**: Unified IST (`UTC+05:30`) lunch and evening dum schedule evaluation shared by `/api/status` and `StoreStatusBadge`.
- **`lib/catering.ts` & `lib/comboBox.ts`**: Guest yield estimation, bulk tier discounts, and custom handi feast box configuration.
- **`lib/loyalty.ts` & `lib/giftCards.ts`**: Royal Dum VIP points, next-tier progress (`getTierProgress`), member discounts, and digital gift voucher creation.
- **`lib/nutrition.ts` & `lib/allergenData.ts`**: Canonical dish profiles (`chicken-biryani`, `mutton-biryani`, `onion-raitha`, `thalcha`), macro totals, and dietary filters.
- **`lib/diningRitual.ts`, `lib/glossaryData.ts`, `lib/provenanceData.ts`, `lib/pairingsData.ts`**: Structured Tamil culinary heritage catalogs and search/filter utilities.
- **`lib/orderTracking.ts` & `lib/faqData.ts`**: Deterministic live order stage tracking and keyword-searchable FAQ catalog.
- **`lib/storage.ts`, `lib/analytics.ts`, `lib/performance.ts`**: SSR-safe TTL storage persistence, PII-scrubbed event telemetry, and Web Vitals budget monitoring.

## 4. Dedicated Routes
- `/`: Main interactive hearth experience.
- `/track`: Real-time order progress timeline from copper handi seal to doorstep delivery.
- `/heritage`: Deep-dive into Cauvery basin Seeraga Samba grain biology and history.
- `/sustainability`: Eco-packaging, plantain leaf polyphenols, and Karur clay handi return loop.
- `/halal`: 100% Zabiha Halal sourcing audit, Muslim butcher protocol, and alcohol-free kitchen guarantee.
- `/catering`: Wedding, corporate, and family feast booking calculator.

## 5. API Endpoints (Next.js App Router)
- `GET /api/health`: Runtime uptime, memory footprint, version, and operational status.
- `GET /api/menu`: Return curated dishes with optional `?category=` and `?q=` keyword filters.
- `GET /api/status`: Real-time IST kitchen dum batch status and operating hours.
- `POST /api/orders`: Server-side catalog pricing, coupon discount, pincode delivery fee, and loyalty points calculation.
- `GET /api/reviews` & `POST /api/reviews`: Verified customer testimonials and validated rating/review ingestion (`1–5`).

## 6. Automated Test Suite
Run tests with:
```bash
npm test
```
Tests cover 62 assertions across formatters, menu search, input validation, WhatsApp URL encoding, coupon optimization, loyalty tiers, multi-currency conversion, Karur delivery & hub matching, nutrition, telemetry privacy, TTL storage, catering math, IST schedule windows, allergen filters, combo boxes, order tracking, FAQ search, server pricing, heritage catalogs, and Web Vitals budgets.
