Live link: https://skyppy-nine.vercel.app/
# Skyppy — Ride-Booking Web Application

**Tagline:** *Your journey, our priority.*

Skyppy is a modern, responsive ride-booking web application built with React, TypeScript, Vite, Tailwind CSS, and React Router DOM for a UI/UX Developer Internship technical assessment. It delivers an end-to-end urban mobility booking flow tailored to Bengaluru commuters—from trip entry and interactive map preview to vehicle fare comparison, driver matching, live simulated tracking, driver calling/cancellation modals, and deterministic no-driver error recovery.

## Links (Placeholders)

- **Live Demo:** `https://skyppy-app.vercel.app` *(replace with deployed Vercel URL)*
- **GitHub Repository:** `https://github.com/your-username/skyppy-ride-booking` *(replace with repository URL)*
- **Figma Design File:** `https://www.figma.com/design/your-file-id/Skyppy-Mobile-UI` *(replace with Figma link)*

---

## Features & Implemented Screens

1. **Home / Ride Booking (`/`)**
   - Personalized greeting, notification drawer, and profile access.
   - Pickup & destination inputs with Bengaluru autocomplete suggestions, input validation, and one-tap location swap.
   - Four service cards (`Ride` active; `Courier`, `Food`, and `Medicine` with clear Coming Soon indicators).
   - Recent (`MG Road`, `Indiranagar`, `Koramangala`) and Popular (`Bengaluru Airport`, `Cubbon Park`, `Orion Mall`) quick-select destinations.
2. **Location Selection (`/locations`)**
   - Dedicated pickup/drop editor with interactive Bengaluru vector route map (`MapIllustration`).
   - Displays pickup marker, drop marker, animated connecting route line, estimated distance (`18.5 km`), and travel time (`42 mins`).
3. **Vehicle Selection (`/vehicles`)**
   - Compare `Bike` (₹85 · 3 mins · 1 passenger), `Auto` (₹145 · 5 mins · 3 passengers, default), and `Cab` (₹220 · 7 mins · 4 passengers).
   - Custom multi-layered SVG illustrations per vehicle type.
   - Instant fare summary updates and sticky thumb-zone CTA on mobile viewports.
4. **Searching for Driver (`/searching`)**
   - Animated circular radar indicator, selected vehicle graphic, progress bar, and cancel search action.
   - Deterministic **Assessment Simulation Control** allowing testers to toggle or immediately test the No Drivers Nearby fallback without random failures.
5. **Driver Assigned (`/driver-assigned`)**
   - Live simulated driver tracking animation along the approach path toward pickup.
   - Verified driver card (`Rahul Kumar`, `4.8` stars, `Hyundai i10`, `KA 03 MN 4521`, `4 minutes` ETA).
   - **Call Driver** simulated voice interface modal (ringing → connected timer, mute/speaker controls, transparent simulation notice).
   - **Cancel Ride** confirmation dialog updating booking status to `CANCELLED` with recovery actions.
6. **No Drivers Available (`/no-drivers`)**
   - Friendly empty-state illustration with **Try Again**, **Change Pickup Location**, and **Back to Home** recovery actions.
7. **Supporting Navigation Views**
   - **Activity (`/activity`):** Active trip banner and past Bengaluru trips with one-tap rebooking.
   - **Offers (`/offers`):** Commuter promo codes (`SKYPPY25`, `BLRCOMMUTE`, `QUICKBIKE`) that dynamically discount trip fares.
   - **Profile (`/profile`):** Rider summary, saved Home/Work shortcuts, and deterministic simulation settings.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite
- **Routing:** React Router DOM (`BrowserRouter`)
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`)
- **Icons:** Lucide React
- **State Management:** React Context API (`BookingContext`) + `sessionStorage` persistence
- **Mock Data:** Local JSON files (`vehicles.json`, `drivers.json`, `locations.json`, `extras.json`)

---

## Project Architecture

```text
src/
├── assets/images/          # Generated local rider & driver portrait assets
├── components/
│   ├── AppShell.tsx        # Responsive shell (Desktop Sidebar + Top Bar + Mobile Bottom Nav)
│   ├── BottomNavigation.tsx
│   ├── Button.tsx
│   ├── ConfirmationModal.tsx
│   ├── DriverDetails.tsx
│   ├── FareSummary.tsx
│   ├── LoadingAnimation.tsx
│   ├── LocationInput.tsx
│   ├── MapIllustration.tsx
│   ├── Navbar.tsx
│   ├── ServiceCard.tsx
│   ├── Sidebar.tsx
│   ├── VehicleArtwork.tsx  # Brand mark & custom Bike/Auto/Cab SVG illustrations
│   └── VehicleCard.tsx
├── context/
│   └── BookingContext.tsx  # Centralized booking state, fare math & simulation controls
├── data/
│   ├── drivers.json
│   ├── extras.json
│   ├── locations.json
│   └── vehicles.json
├── hooks/
│   └── useBooking.ts
├── pages/
│   ├── Activity.tsx
│   ├── DriverAssigned.tsx
│   ├── Home.tsx
│   ├── LocationSelection.tsx
│   ├── NoDrivers.tsx
│   ├── Offers.tsx
│   ├── Profile.tsx
│   ├── SearchingDriver.tsx
│   └── VehicleSelection.tsx
├── types/
│   └── index.ts
├── App.tsx
├── index.css
└── main.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Type-Check & Production Build

```bash
npm run lint
npm run build
```

Production assets are emitted to `dist/`.

---

## Deploying to Vercel

This repository includes `vercel.json` configured with SPA fallback rewrites (`/(.*) -> /index.html`) so deep links and browser refreshes work seamlessly.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. No environment variables or backend services are required. Click **Deploy**.

---

## Internship Assessment Write-Up & Figma Design Specification

### Figma Mobile Screen Specification (390 × 844 px frame, 8px spacing grid)

- **Color Styles:** Primary Navy `#14213D`, Secondary Blue `#38BDF8`, Accent Orange `#FF8A3D`, Canvas `#F7F9FC`, Card `#FFFFFF`, Border `#E5EAF1`, Ink `#172033`, Muted `#64748B`, Success `#16A34A`, Error `#DC2626`.
- **Typography Styles:** Display (`Plus Jakarta Sans` Bold 24–28px), Section Title (`Plus Jakarta Sans` Bold 16–18px), Body (`DM Sans` Medium/Regular 14–16px), Numeric/Plate (`JetBrains Mono` SemiBold 14px).
- **6 Core Mobile Artboards:**
  1. `01_Home` — Top greeting bar, "Where to?" card with pickup/drop + swap, 4-card service grid, recent/popular chips, fixed 4-tab bottom bar.
  2. `02_Location_Selection` — Back header, 240px route map canvas, pickup/drop editor card, recent spots list, fixed bottom "Confirm locations" CTA.
  3. `03_Vehicle_Selection` — Back header, compact trip summary card, 3 stacked vehicle cards (`Auto` selected with `#14213D` border & `#F0F9FF` tint), fare breakdown, sticky bottom CTA bar with live total.
  4. `04_Searching_Driver` — Centered radar rings + selected vehicle artwork, progress bar, route summary card, bottom "Cancel search" button.
  5. `05_Driver_Assigned` — Confirmation banner, live tracking map with animated driver badge, Rahul Kumar verification card (`Hyundai i10 · KA 03 MN 4521 · 4.8★ · 4 min`), trip fare card, sticky 50/50 "Call Driver" & "Cancel Ride" action bar.
  6. `06_No_Drivers` — Centered empty-radar illustration, reassuring copy, stacked "Try Again", "Change Pickup Location", and "Back to Home" actions.

### Two Key Design Decisions

1. **High-Contrast Daylight Legibility & 60-30-10 Color Hierarchy:** Outdoor riders frequently book cabs in bright sunlight. Rather than using low-contrast pastel gradients or decorative pills, Skyppy pairs a crisp `#F7F9FC` neutral canvas and `#FFFFFF` cards with deep navy `#14213D` typography and a high-intent `#FF8A3D` orange action color paired with `#14213D` button labels (>7:1 contrast ratio). Semantic states (`Success` `#16A34A`, `Error` `#DC2626`) always combine color with explicit iconography and clear labels.
2. **Zero-Friction Persistent Booking State with Deterministic Edge-Case Testing:** Booking parameters (`pickup`, `destination`, `selectedVehicleId`, `fare`, `appliedPromoCode`, and `bookingStatus`) live in a centralized React Context synced to `sessionStorage`. Navigating back from Vehicle Selection to edit a pickup address preserves the user's chosen vehicle and promo code, while browser refreshes never wipe an active confirmed ride. Meanwhile, the deterministic No-Driver simulation switch lets reviewers inspect both success and empty/error states reliably without unpredictable random timeouts.

### Supporting One-Handed Mobile Usage

- **Thumb-Zone Anchoring:** Primary confirmation actions (`Find a Ride`, `Confirm locations`, `Confirm Ride`, `Call Driver` / `Cancel Ride`) and the 4-tab bottom navigation are anchored inside the bottom 35% natural thumb arc, while informational context (route distance, trip headers, back arrows) sits in the upper stretch/reach zone.
- **Generous Hit Targets:** Interactive rows, swap controls, vehicle cards, and modal buttons enforce a minimum `44×44px` (`48–52px` on primary CTAs) touch target to prevent mis-taps while walking or commuting.
- **Instant Visual Confirmation:** Tapping a vehicle card updates both the card border/checkmark and the sticky bottom fare bar simultaneously without forcing the user to scroll down to inspect a hidden total.

---

## Mock Data Details

- `src/data/vehicles.json` — Bike (₹85, 3 min), Auto (₹145, 5 min), Cab (₹220, 7 min) with per-km pricing for custom routes.
- `src/data/drivers.json` — Primary driver `Rahul Kumar` (`4.8`★, `Hyundai i10`, `KA 03 MN 4521`, `4 minutes` ETA) and regional fleet profiles.
- `src/data/locations.json` — Bengaluru landmarks (`Whitefield`, `MG Road`, `Indiranagar`, `Koramangala`, `Bengaluru Airport`, `Cubbon Park`, `Orion Mall`, `HSR Layout`, `Jayanagar`, `Electronic City`) with normalized map coordinates.

## AI Tools Disclosure

This application was engineered with the assistance of AI-powered software development tools for component scaffolding, TypeScript refactoring, custom vector artwork, and portrait asset generation. All UX flows, accessibility standards, state transitions, and responsive layouts were structured and verified against the assessment requirements.
