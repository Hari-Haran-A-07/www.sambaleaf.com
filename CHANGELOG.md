# Changelog
All notable changes to SAMBALEAF are documented in this file.

## [2.4.0] - 2026-12-24 — Tamil Localization Recovery, Modular Heritage & Release Readiness
### Fixed & Improved
- **Tamil Localization Integrity**: Decoded corrupted UTF-8 strings across `LanguageToggle` (`தமிழ்`) and `lib/translations/ta.ts`.
- **Cross-Route Header & Footer Navigation**: Updated section anchor hrefs to root-relative `/#...` links for seamless navigation from `/track`, `/catering`, `/heritage`, `/halal`, and `/sustainability`.
- **Persistent Accessibility & Currency Preferences**: Stored text-scale, high-contrast mode, and NRI display currency in TTL storage (`lib/storage.ts`) with keyboard `Escape` support.
- **Safe WhatsApp Encoding & Review Ingestion**: Replaced raw `%0A` strings with `encodeURIComponent` across `OrderBuilder`, `FeastCalculator`, `CateringInquiryModal`, `/catering`, and `FeedbackModal`; connected `CustomerReviews` submission modal to `POST /api/reviews`.

### Added
- **Site Configuration (`lib/siteConfig.ts`)**: Single source of truth for brand details, hotline, WhatsApp number, Karur coordinates, and dining hours.
- **Unified Order Pricing (`lib/orderPricing.ts`) & Coupon Optimization (`lib/coupons.ts`)**: Server-side pricing pipeline (`calculateOrderPricing`) and `getBestCoupon` savings recommender.
- **Currency & Duration Utilities (`lib/currency.ts`, `lib/formatters.ts`)**: Added `isSupportedCurrency`, `getSupportedCurrencies`, `clampQuantity`, and `formatDurationMinutes`.
- **Karur Zone Search (`lib/deliveryZones.ts`)**: Added `listAllZones`, `findDeliveryZone`, and quick pincode chips in `DeliveryRadiusChecker`.
- **Heritage Data Libraries (`lib/diningRitual.ts`, `lib/glossaryData.ts`, `lib/provenanceData.ts`, `lib/pairingsData.ts`)**: Extracted structured cultural catalogs with glossary search and category filters.
- **Web Vitals Budget Monitor (`lib/performance.ts`)**: Added LCP observer, metric buffer, and `getWebVitalsBudgetStatus`.
- **Expanded Automated Test Suite**: Expanded `scripts/test-runner.js` from 50 to 62 passing tests (`npm test`).

## [2.3.0] - 2026-12-15 — Store Persistence, Modular Catalogs & Quality Assurance
### Fixed & Improved
- **Kitchen Ticket (KOT) Accuracy**: Fixed sample item unit-price multiplication (`280` per unit) and stabilized token ID generation in `KitchenTicketModal`.
- **Persistent Cart State**: Wired `StoreProvider` (`lib/store.tsx`) to `lib/storage.ts` with 24-hour TTL hydration across multi-page navigation.
- **Allergen & Dietary Alignment**: Standardized `thalcha` ID in `lib/allergenData.ts` with alias lookup (`getAllergenProfile`) and dietary constraint filtering (`filterDishesByDietary`).
- **Accessible FAQ Accordions**: Switched `CustomerFAQ` accordion tracking to stable `faq.id` keys and added `aria-expanded` attributes.
- **Validated Membership & Gifting Flows**: Added patron validation (`isValidName`, `isValidPhone`) to `RoyalClubModal` and sanitized WhatsApp voucher links (`createGiftVoucher`, `buildGiftVoucherShareUrl`) in `GiftCardModal`.

### Added
- **Karur Pickup Hubs Module (`lib/hubs.ts`)**: Centralized hub coordinates, Google Maps navigation links, and served pincode matching (`getPickupHubByPincode`).
- **Loyalty Tier Progress & Discount Math (`lib/loyalty.ts`)**: Added `getTierProgress` and `calculateLoyaltyDiscount`.
- **Custom Handi Feast Box Engine (`lib/comboBox.ts`)**: Extracted box options, calorie/price totals, and full custom-box WhatsApp checkout (`buildComboWhatsAppUrl`).
- **Deterministic Order Tracking & FAQ Search (`lib/orderTracking.ts`, `lib/faqData.ts`)**: Extracted query validation, seeded/hashed tracking lookup, and FAQ keyword filtering.
- **Unified Menu Search & Review Analytics (`lib/data.ts`, `lib/reviewsData.ts`)**: Shared `searchMenuItems` across `MenuSearchBar` and `/api/menu?q=...`, plus `filterReviews` and `getRatingDistribution`.
- **Automated Test Expansion**: Expanded `scripts/test-runner.js` from 36 to 50 passing tests.

## [2.2.0] - 2026-12-12 — Platform Hardening, Catering Engine & IST Scheduling
### Fixed & Improved
- **UTF-8 Encoding Integrity**: Repaired mojibake characters across WhatsApp checkout messages, local business JSON-LD schema, catering modal, and nutritional modal.
- **Catalog & Nutrition Alignment**: Standardized `thalcha` dish ID mapping (`getDishNutrition`) and wired `NutritionalInfoModal` directly to `lib/nutrition.ts` (`DISH_NUTRITION` & `GRAIN_COMPARISON`).
- **Order & Review API Hardening**: Enforced server-side `MENU_ITEMS` pricing, pincode validation (`calculateDeliveryFee`), loyalty point computation, and review rating bounds (`1–5`).
- **CartDrawer Live Promo & Telemetry**: Re-evaluates active promo codes on quantity updates, includes promo breakdown in WhatsApp order summaries, and dispatches privacy-safe analytics events.

### Added
- **Feast & Catering Pricing Engine (`lib/catering.ts`)**: Shared yield calculations, banana leaf buffers, and bulk tier discounts powering `FeastCalculator` and `/catering`.
- **Expanded Validation & Sanitization (`lib/validation.ts`)**: Added `normalizeIndianPhone`, `isValidPincode`, `isValidName`, and `sanitizeText`.
- **Centralized IST Kitchen Schedule (`lib/kitchenSchedule.ts`)**: Unified UTC+05:30 lunch/evening dum window detection for `/api/status` and `StoreStatusBadge`.
- **Expanded Automated Test Suite**: Added unit tests for catering yields, validation/sanitization helpers, and IST kitchen windows (36 passing tests).

## [2.1.0] - 2026-11-12 — Diagnostics, Telemetry, and Kitchen Intelligence Suite
### Added
- **Health & Diagnostic Route (`/api/health`)**: Process uptime, Node.js memory footprint, and sub-service heartbeat checks.
- **Karur Delivery Zones Engine (`lib/deliveryZones.ts`)**: Modular delivery coverage checks and free threshold calculations.
- **Nutritional & Calorie Intelligence (`lib/nutrition.ts`)**: Seeraga Samba grain macros, low-GI analysis, and meal portion calorie calculator.
- **Traditional Handi Reheating Guide (`lib/reheatingGuide.ts`)**: Authentic tawa dum, bamboo steam bath, and microwave revival instructions.
- **Privacy-Conscious Telemetry (`lib/analytics.ts`)**: PII-scrubbed client event logging and conversion tracking.
- **Web Share & Clipboard Utility (`lib/share.ts`)**: Native mobile sharing with WhatsApp and clipboard fallbacks.
- **Resilient Client Storage (`lib/storage.ts`)**: SSR-safe localStorage wrapper with TTL expiration and memory fallback.
- **REST API Specifications (`docs/API_DOCUMENTATION.md`)**: Comprehensive request/response schema documentation.
- **Expanded Test Coverage**: Automated test suites for delivery zones, nutrition calculations, privacy analytics, and storage fallbacks (28 passing tests).
- **XML Dynamic Sitemap Update**: Added dedicated entries for `/catering`, `/halal`, `/heritage`, `/sustainability`, and `/track`.

## [2.0.0] - 2026-11-05 — The Complete Production Heritage Suite
### Added
- **Automated Test Runner**: In-house universal test harness covering formatters, menu data, validation, and coupons.
- **Real-Time Order Tracking Route (`/track`)**: Step-by-step handi timeline and driver contact simulation.
- **Seeraga Samba Heritage Story (`/heritage`)**: Agricultural history, soil terroir, and Basmati comparison.
- **Green Kitchen & Eco-Packaging (`/sustainability`)**: Banana leaf polyphenols and Karur clay handi return loop.
- **100% Halal Sourcing Audit (`/halal`)**: Hand-slaughtered Zabiha protocols and alcohol-free kitchen guarantee.
- **Wedding & Corporate Catering Portal (`/catering`)**: Live guest estimator and custom package builder.
- **Customer Feedback & Social Proof Engine**: Verified Karur testimonials, star ratings, and satisfaction metrics.
- **Live Kitchen Hearth & Dum Monitor**: Real-time batch indicators, remaining yield, and Ustad tasting notes.
- **Custom Handi Feast Box Configurator**: Combo builder with starters, desserts, and instant cart integration.
- **Feast & Bulk Portion Calculator**: Precise raw rice kg, raitha litres, and leaf count planner.
- **Banana Leaf Dining Ritual Interactive Guide**: Sacred 5-step Tamil traditional dining etiquette.
- **Native Terroir & Spice Provenance Explorer**: Transparent sourcing of Ramnad Mundu chillies, Kangeyam ghee, etc.
- **Web Audio Ambience Player**: Procedural culinary dining soundscape synthesizer.
- **Royal Dum Club VIP Pass**: Tiered rewards (Bronze, Silver, Gold Ustad), points calculator, and digital pass.
- **Digital Feast Gift Cards**: Denomination vouchers with WhatsApp celebration sharing.
- **Karur Neighborhood Pickup Hub Directory**: Opening hours, contact lines, and Google Maps directions.
- **Allergen & Safety Matrix**: Complete dietary disclosures and cross-contamination guidelines.
- **Keyboard-Navigable Menu Search**: `/` shortcut with instant query and category filtering.
- **Promo Code Engine**: Validation for `SAMBAFIRST` (15% off) and `KARURFEAST` (₹100 off).
- **Schema.org Structured Data**: Complete JSON-LD `Restaurant` rich snippets for Google search.
- **Multi-Currency Converter**: Support for NRI patrons gifting from UAE (AED), USA (USD), Singapore (SGD), UK (GBP).
- **Accessibility Controls (a11y)**: Font scaler (A, A+, A++), high contrast mode, and WCAG 2.1 compliance.
- **Kitchen Order Ticket (KOT) Generator**: Printable 80mm thermal receipt format.
- **Web Vitals Telemetry Logger**: FCP, LCP, and CLS performance observer.
- **PWA Offline Connectivity Banner**: Real-time online/offline detector with phone hotline.
- **App Router REST API Endpoints**: `/api/menu`, `/api/status`, `/api/orders`, `/api/reviews`.

## [1.1.0] - 2026-10-07
- Added interactive Dum Handi Web Audio API simulation
- Added 4 signature dish showcases
- Added Step-by-Step WhatsApp Order Builder
- Added Client Kitchen CMS Drawer
