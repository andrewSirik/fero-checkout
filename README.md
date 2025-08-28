# FERO • Checkout (Take-Home)

A small Next.js + TypeScript + Tailwind app that implements a **3-step checkout**:

1. Cart Review (GET `/api/cart`)
2. Shipping Info (form with validation)
3. Payment (GET `/api/payment-methods`, POST `/api/pay`)

All API endpoints are mocked using **Next.js Route Handlers**. State persists across refreshes via **Zustand (persist middleware)** and is cleared on successful payment.

---

# API Examples

# Cart

curl http://localhost:3000/api/cart

# Payment methods

curl http://localhost:3000/api/payment-methods

# Pay

curl -X POST http://localhost:3000/api/pay \
 -H "Content-Type: application/json" \
 -d '{"cart":[{"id":"sku-hoodie-001","name":"FERO Essential Hoodie","price":64.99,"qty":1,"image":"..."}],"shipping":{"name":"John Doe","email":"john@doe.com","address":"1 Main St","phone":"+123"},"paymentMethodId":"pm-card"}'

## Tech Stack

-   Next.js (App Router) + React 18 + TypeScript
-   Tailwind CSS for styling
-   Zustand for global state with localStorage persistence
-   zod + react-hook-form for form validation
-   Mocked API routes under `/app/api/*`

## Getting Started

```bash
pnpm i        # or npm i / yarn
pnpm dev      # http://localhost:3000
```

> _Node 18+ recommended._

## Notes & Decisions

-   **Persistence:** Uses `zustand/middleware` `persist` with key `fero-checkout`. On successful payment, the store is reset to clear progress.
-   **Validation:** `zod` schema validates all shipping fields. Errors appear inline.
-   **Loading & Errors:** Each API call renders loading skeletons and error states with a retry.
-   **UX:** Clean, responsive layout, accessible controls, keyboard-friendly.
-   **API Behavior:** `/api/pay` simulates latency and has a 20% random failure to demonstrate error handling.

## Optional Enhancements (nice-to-haves)

-   Add E2E tests (Playwright) and unit tests (Vitest/RTL).
-   Support deep links per step and server mutations.
-   Hook a real payment provider mock (Stripe test mode).
