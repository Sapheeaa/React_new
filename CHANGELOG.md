# Decision log — Mini-shop (Task 3)

## 2026-12-26 — Constants extraction

- **Did:** Added shared API, storage, error-message, and UI constants under `src/constants/`; updated app, product, hook, store, and test usage.
- **Options considered:** Keep literals in current files; or centralize repeated values in typed constant modules. The student selected the centralization approach.
- **Decision & justification:** The student chose `src/constants/` modules so shared values have a single source of truth and are easier to update.
- **Concepts explained:** Centralized constants reduce drift and keep API, persistence, and UI values consistent.
- **TODO:** Revisit UI constants when cart and theme components are implemented.

## 2026-12-26 — Choosing async function syntax

- **Did:** Reviewed the `fetchProducts` declaration; retained the existing `async function` form.
- **Options considered:** Keep `async function fetchProducts() { ... }` or use `const fetchProducts = async () => { ... }`; considered readability, consistency, and declaration behavior.
- **Decision & justification:** The student chose the function declaration because it reads more clearly as a helper function rather than a component.
- **Concepts explained:** `async` allows `await` and returns a Promise; the named function is defined inside the effect and called there; it is a helper because the effect calls it directly and it returns no JSX.
- **TODO:** None.

## 2026-12-26 — Matching component filename casing

- **Did:** Renamed `src/App.tsx` to `src/app.tsx`; existing imports now match the tracked filename casing.
- **Options considered:** Change the test import to `./App`, or rename `App.tsx` to `app.tsx`; considered the existing filename style and consistency across imports.
- **Decision & justification:** Rename the module — "пусть все будет в кебаб кейс, маленькие буквы через дефис".
- **Concepts explained:** Windows may resolve paths regardless of case, while the Linux CI runner requires import casing to match the tracked filename.
- **TODO:** None.

## 2026-12-26 — State library choice: Zustand

- **Did:** Installed `zustand`, created `src/store/cart-store.ts` with `items`, `addItem`, `removeItem`, `setQuantity`, and wired it to the app.
- **Options considered:** Redux Toolkit (RTK) vs Zustand. RTK offers strict structure, DevTools, and RTK Query pairing in Task 4; Zustand offers minimal boilerplate, selector-based selective subscriptions, and TanStack Query pairing in Task 4.
- **Decision & justification:** The student chose Zustand because the task focuses on state management and Context vs store, and Zustand delivers partial updates via selectors with far less code.
- **Concepts explained:** A store is external state shared across components; selectors (`useCartStore(s => s.items)`) subscribe a component only to the selected slice, so unrelated UI does not re-render; `set` returns a new state object (immutability, no direct mutation).
- **TODO:** None.

## 2026-12-26 — Context vs Store split (Feature 6 rationale)

- **Did:** Implemented theme via React Context (`ThemeProvider` + `useTheme`) and cart/products via Zustand store.
- **Options considered:** Put both theme and cart in Context, both in store, or split them. Considered update frequency, consumer count, and selective subscription.
- **Decision & justification:** Theme goes to Context because it changes rarely and is consumed across the tree (cross-cutting UI concern); the cart goes to the store because it changes frequently and components must subscribe selectively to avoid unnecessary re-renders.
- **Concepts explained:** React Context has no selective subscription — every consumer re-renders when the value changes — so it fits theme/i18n but not frequently changing state. A dedicated store with selectors re-renders only the components whose selected slice changed.
- **TODO:** None.

## 2026-12-26 — Single-page layout, cart as sticky flyout

- **Did:** Kept the app as a single page; implemented cart summary as a flyout panel opened from the header, with `onClose` support.
- **Options considered:** One page with flyout vs multi-page routing (react-router-dom) with a separate `/cart` page.
- **Decision & justification:** The student chose one page: fewer dependencies, less code, and the cart summary still persists while scrolling and across reloads via localStorage.
- **Concepts explained:** A flyout is a panel that opens on interaction (e.g., clicking the cart icon); `onClose` is an optional prop so the same `CartSummary` can work as a permanent panel (no close button) or as a closable flyout.
- **TODO:** None.

## 2026-12-26 — Data source: FakeStore API

- **Did:** Implemented `use-products` hook that fetches `https://fakestoreapi.com/products`.
- **Options considered:** FakeStore API vs local `products.json`.
- **Decision & justification:** The student chose FakeStore API for realistic remote data; no API key required.
- **Concepts explained:** `useEffect` runs the fetch once on mount; `loading`/`error` states drive skeleton and error UI; `AbortController` cancels the request on unmount to avoid state updates on unmounted components.
- **TODO:** None.

## 2026-12-26 — Error handling in `useProducts`

- **Did:** Added human-readable error mapping (`toUserMessage`) for network errors (`TypeError`), HTTP errors (`!response.ok`), invalid JSON (`SyntaxError`), and unexpected data format (`INVALID_DATA`).
- **Options considered:** Minimal `throw new Error` vs detailed status branching (e.g., 404-specific handling) vs simplified mapping.
- **Decision & justification:** The student chose simplified error handling without status-specific branches because the mini-shop has a single endpoint, no pagination, and no search; this keeps the hook readable while still showing understandable messages to users.
- **Concepts explained:** `fetch` throws `TypeError` only on network failure; HTTP 4xx/5xx do not reject automatically, so `response.ok` must be checked; `response.json()` can throw `SyntaxError`; `AbortError` is not a user-facing error.
- **TODO:** None.

## 2026-12-26 — Cart persistence with `persist`

- **Did:** Wrapped the Zustand store with `persist` and `name: CART_STORAGE_KEY`; cart survives reloads.
- **Options considered:** Manual `localStorage` sync vs Zustand `persist` middleware.
- **Decision & justification:** The student chose `persist` to avoid manual serialization/subscription code and rely on the library's hydration.
- **Concepts explained:** `name` is the localStorage key; `persist` reads stored state on load and writes state on every `set`; `partialize`/`version`/`migrate` exist for advanced cases but are not needed here.
- **TODO:** None.

## 2026-12-26 — Cart summary implementation and handlers

- **Did:** Created `cart-summary.tsx` and `cart-summary.module.css`; handlers `handleDecrease`, `handleIncrease`, `handleRemove`; total quantity (`totalQuantity`) for the "N items" label; `onClose` close button shown only when provided.
- **Options considered:** Inline `onClick` handlers vs named `handle*` functions; count positions (`items.length`) vs total quantity (`sum of quantity`).
- **Decision & justification:** Named handlers were used for the cart summary because multiple controls act on the same item and explicit names clarify intent; total quantity is used for "items" wording to match the mockup. `onClose` is optional so the same component works as a permanent panel and as a flyout.
- **Concepts explained:** `onClose && (...)` conditionally renders the close button; `items.reduce((sum, item) => sum + item.quantity, 0)` counts total units; `setQuantity(id, quantity)` sets exact quantity and removes the item when `quantity <= 0`; `handleDecrease` simply calls `setQuantity(id, qty - 1)`.
- **TODO:** None.

## 2026-12-26 — Product card handler: inline

- **Did:** Kept `onClick={() => addItem(product)}` inline in `product-card.tsx`.
- **Options considered:** Inline handler vs named `handleAddToCart`.
- **Decision & justification:** The student chose inline because the handler is a single call to `addItem(product)`, used in one place, and naming adds noise without benefit. Revisit if logic grows (analytics, checks, multiple actions).
- **Concepts explained:** Event handlers must be passed, not called (`onClick={handleClick}`, not `onClick={handleClick()}`); inline arrow functions are equivalent for short handlers.
- **TODO:** None.

## 2026-12-26 — Theme via Context and DOM attribute

- **Did:** Created `theme-context.tsx` with `ThemeProvider` and `useTheme`; state persisted in localStorage; applied `data-theme` on `<html>` in `useEffect`; memoized context value with `useMemo`.
- **Options considered:** Theme in Context vs theme in store; direct `data-theme` attribute vs separate CSS class on `body`.
- **Decision & justification:** Theme in Context because it changes rarely and is consumed app-wide; `data-theme` on `<html>` because it is the single allowed direct DOM manipulation and lets CSS variables switch themes centrally.
- **Concepts explained:** `useMemo` stabilizes the context `value` reference so consumers do not re-render unnecessarily; `useEffect` with `[theme]` runs when theme changes; `useTheme` throws a clear error if called outside `ThemeProvider`; `useState` lazy initializer reads saved theme once.
- **TODO:** None.

## 2026-12-26 — Header, badge and flyout

- **Did:** Created `header.tsx` with theme toggle, cart icon, total quantity badge, and flyout container rendering `CartSummary` when `isCartOpen`.
- **Options considered:** Badge counts positions vs total quantity; flyout always visible vs toggled.
- **Decision & justification:** Badge uses total quantity to match the cart summary wording; flyout toggles on cart button click and closes via `onClose`.
- **Concepts explained:** `useState(false)` for `isCartOpen`; `setIsCartOpen(v => !v)` toggles state; conditional rendering `{isCartOpen && (...)}` mounts the flyout only when open.
- **TODO:** None.

## 2026-12-26 — File naming and type placement

- **Did:** Applied kebab-case to all files; moved shared types to `src/types/`; kept component-local prop types (`ProductCardProps`, `CartSummaryProps`) next to their components.
- **Options considered:** All types in `src/types/` vs only reused types in `src/types/` and local types in components.
- **Decision & justification:** The student refined the rule: only reused types belong in `src/types/`; local prop types can live in the component file.
- **Concepts explained:** Kebab-case avoids case-mismatch issues on Linux (case-sensitive) and keeps naming consistent; separating reusable types avoids circular imports and duplicate definitions.
- **TODO:** None.

## 2026-12-26 — Unit tests (Vitest + RTL)

- **Did:** Added tests for cart store, `useProducts`, `ProductList`, `ProductCard`, `CartSummary`, `ThemeContext`, and `App`; total 22 tests passing.
- **Options considered:** Test implementation details vs behavior; mock fetch vs real network.
- **Decision & justification:** Tests target behavior (items in store, rendered text, quantities, theme attribute) and mock `fetch` with `vi.stubGlobal` to keep tests deterministic.
- **Concepts explained:** `getState()` accesses store outside React; `renderHook` + `waitFor` test async hooks; `getByRole`/`getByText` query the DOM; `fireEvent` simulates user actions; `beforeEach` resets store and localStorage; `getAllByText` / `{ selector: 'strong' }` disambiguate duplicate text.
- **TODO:** None.

## 2026-12-26 — Playwright E2E scope

- **Did:** Kept the provided Playwright config (`pnpm build && pnpm preview --port 4173`, Chromium, headless); added specs for add-to-cart, quantity change, persistence across reload, and theme toggle.
- **Options considered:** Dev server vs production preview for E2E; navigation-based persistence test vs reload-based persistence test (single-page layout).
- **Decision & justification:** E2E runs against the production build per TASK.md; persistence is verified via reload because the app has no multi-page navigation.
- **Concepts explained:** `webServer` starts the app before tests; `page.goto`, `getByRole`, `toHaveAttribute`, `page.reload` simulate user journeys; `baseURL` points to the preview port.
- **TODO:** Fix `tsconfig` Node types and resolve syntax/encoding issue in `theme.spec.ts` before final CI run.

## 2026-12-26 — Tooling, formatting and CI

- **Did:** Set up/used Vite + React + TS + Oxlint + Oxfmt + Husky + Vitest + RTL + Playwright; fixed formatting via `oxfmt`; addressed TypeScript `process` errors by adding `playwright.config.ts` to the appropriate tsconfig include with `"node"` types.
- **Options considered:** `oxfmt --check` only vs running `oxfmt .` to fix formatting; adding `"node"` to root tsconfig vs tsconfig for config files.
- **Decision & justification:** Run `pnpm exec oxfmt .` to rewrite files so pre-commit passes; include `playwright.config.ts` where Node types are configured.
- **Concepts explained:** `oxfmt --check` reports issues without changing files; pre-commit fails if formatting check fails; TypeScript 6+ does not auto-load `@types/*`, so `types` must be explicit; `process` is a Node global requiring `@types/node`.
- **TODO:** Ensure final `pnpm format`, `pnpm test`, and `pnpm e2e` pass before PR; verify no `any`/`ts-ignore`.

## 2026-12-26 — Deployment and PR (pending)

- **Did:** Not yet deployed; PR not yet opened.
- **Options considered:** Vercel / Netlify / GitHub Pages.
- **Decision & justification:** Pending — must deploy and add live link to PR description; PR must target `state-management`, not `main`, and include the score checklist.
- **Concepts explained:** Deployment is required by TASK.md (penalty otherwise); PR checklist confirms each Feature is satisfied.
- **TODO:** Deploy, add link to PR, open PR with checklist.

## 2026-12-27 — Coaching scope

- **Did:** Declined a request to apply every review finding in one pass; this work remains student-driven.
- **Options considered:** Review and correct everything at once, or review the current implementation and proceed through small, justified steps.
- **Decision & justification:** The student asked for a complete sweep; implementation is deferred until the relevant step is reviewed and confirmed.
- **Concepts explained:** None.
- **TODO:** Review the implementation and choose the next focused improvement.

## 2026-12-27 — Function syntax consistency

- **Did:** Converted `App`, `ProductCard`, `useProducts`, `fetchProducts`, and `toUserMessage` to `const`-assigned arrow functions.
- **Options considered:** Preserve the existing declaration choices, or standardize declarations as `const`-assigned arrow functions; considered consistency, readability, and hoisting.
- **Decision & justification:** The student chose `const`-assigned arrow functions "чтобы все было в едином стисе с использованием современного синтаксиса".
- **Concepts explained:** Function declarations and arrow functions are both modern JavaScript; arrow functions assigned to `const` are not hoisted.
- **TODO:** Decide whether to address E2E coverage for navigation and deterministic API stubbing.

## 2026-12-27 — Mocking fetch in App test

- **Did:** Stubbed `fetch` in the App test setup with a successful empty-product response and awaited the empty state; preserved the student's removal of the skeleton-loading test.
- **Options considered:** Call the external FakeStore API or stub `fetch` locally; considered deterministic test behavior and isolation.
- **Decision & justification:** The student requested a local `fetch` mock in `beforeEach`, consistent with the existing test strategy of mocking fetch to keep tests deterministic.
- **Concepts explained:** A mocked response prevents unit tests from depending on network availability; `findByText` waits for the asynchronous loading result.
- **TODO:** None.
