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
