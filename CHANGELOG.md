# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice

- **Did:** Selected React Router for Task 2.
- **Options considered:** React Router or TanStack Router; compared nested-route APIs, params/search params, data-loading model, learning/setup cost, and fit with later state/query choices. Reading: `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** React Router — «потому что это самый распространённый роутер в React-экосистеме, много информации о том, как с этим работать».
- **Concepts explained:** Router libraries differ in route configuration, URL APIs, and data-loading patterns.
- **TODO:** Decide URL schema before implementing routes.

## 2026-12-17 — React Router mode

- **Did:** Selected declarative mode for React Router.
- **Options considered:** Declarative mode with component-based route configuration/fetching, or data mode with loaders/actions and RouterProvider; compared app size, where loading/errors belong, and testability. Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Declarative mode — «Потому что так проще: мы читаем страницу и поиск прямо из URL через useSearchParams, и не нужно городить отдельный loader, который бы делал то же самое».
- **Concepts explained:** Declarative routes are configured with components; data routers add route-level loaders/actions.
- **TODO:** Decide URL schema before implementing routes.

## 2026-12-17 — URL schema deferred

- **Did:** Recorded that URL design will follow a route sketch.
- **Options considered:** Page/search in query params with a child detail path param, or page/detail as path segments with search in query; compared shareability, history navigation, route hierarchy, and URL/UI consistency. Reading: `docs/router.md` → Basic Routing (URL values) and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** Deferred by student — revisit during the route sketch; student asked to receive the implementation plan first.
- **Concepts explained:** Query parameters and path parameters can both represent URL state.
- **TODO:** Sketch routes, then choose the URL schema before implementing them.

## 2026-12-17 — Testing decisions not reached

- **Did:** Marked test-strategy decisions for a later planning step.
- **Options considered:** Not presented in this planning step.
- **Decision & justification:** Unresolved (not student's call) — unit-test strategy and Playwright scope/organization were not reached; the student asked first for the implementation plan.
- **Concepts explained:** Unit/RTL and E2E tests cover different levels of behavior.
- **TODO:** Present options and reading before beginning test work.

## 2026-12-18 — URL schema

- **Did:** Confirmed page and search as query parameters, with the selected character ID in the `/characters/:id` child route.
- **Options considered:** Keep page/search in query and character ID in the child path, or encode page/detail in path segments while keeping search in query; compared shareable state, browser history, route hierarchy, and URL/UI consistency. Reading: `docs/router.md` → Basic Routing (URL values) and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** «page и search — в query, потому что это настройки списка. id — в пути, потому что деталь — отдельный ресурс. Так page и search сохраняются при открытии и закрытии детали, а ссылка полностью воспроизводит состояние».
- **Concepts explained:** Query parameters represent list state; a path parameter identifies the selected detail resource.
- **TODO:** Continue implementing the list/search flow; correct current build and lint failures before treating the router setup as verified.

## 2026-12-18 — Step 1–2 verification and deferred work

- **Did:** Verified the working branch, router dependency/lockfile, harness integrity, and a successful production build. The student corrected the URLSearchParams import and detail-link query string.
- **Options considered:** Not presented as a separate choice; the student clarified the intended timing for the existing placeholders and tests.
- **Decision & justification:** Keep the currently empty API/hook/search/pagination files for the upcoming request/data step, and write tests during the designated testing step.
- **Concepts explained:** An empty scaffold file may be intentionally unfinished; build/type-check and tests/lint validate different parts of the project.
- **TODO:** Plan the Rick & Morty request/data flow before implementing it.

## 2026-12-18 — Fetch-layer structure

- **Did:** Chose an API module for request URL construction and response parsing, with hooks responsible for UI data state.
- **Options considered:** Central API module called by hooks, or request code kept inside each hook; compared reuse, traceability, independent list/detail states, and testability. Reading: `docs/TASK.md` Features 3–5 and Rick & Morty API Character documentation.
- **Decision & justification:** «API-модуль держит формирование URL и разбор ответа в одном месте, хуки управляют состоянием. Список и деталь имеют независимые состояния, сеть легко мокать в тестах».
- **Concepts explained:** An API module encapsulates the network boundary; hooks coordinate request lifecycle state for the UI. A data-flow sketch describes how inputs, requests, results/status, and rendered UI connect.
- **TODO:** Implement the API functions and hooks, then connect their states to the list and detail UI.

## 2026-12-18 — Request data-flow sketch

- **Did:** Mapped list and detail request responsibilities before coding.
- **Options considered:** Not a separate implementation choice; mapped each request's inputs, API caller, hook state, and UI output using the selected API-module-plus-hooks structure.
- **Decision & justification:** List flow: `CharactersPage` takes `page/search` from the URL and passes them to `useCharacters`; the hook calls `fetchCharacters` and stores list/loading/error; the page renders loading, error, or cards and pagination. Detail flow: `CharacterDetail` takes `id` from the URL and passes it to `useCharacter`; the hook calls the detail request and stores its result; the detail panel renders loading, error, or character data.
- **Concepts explained:** Separate hooks allow list and detail requests to keep independent lifecycle state.
- **TODO:** Implement the request functions and hook logic in the student's own code.

## 2026-12-18 — API and hook implementation checkpoint

- **Did:** Added Rick & Morty API functions for the paginated character list and individual character, passed URL state into hooks, and connected loading/error/data states to the list and detail views.
- **Options considered:** Followed the previously selected API-module-plus-hooks structure and the previously sketched list/detail data flow.
- **Decision & justification:** Continued with the student's chosen separation: API functions make requests; hooks own independent UI request state.
- **Concepts explained:** `AbortController` can cancel an obsolete request; API pagination accepts a `page` parameter and returns pagination metadata.
- **TODO:** Review lint findings around state updates in effects; ensure aborted requests cannot change current loading state; add visible pagination controls and render character cards/links in the list. Tests remain deferred to the testing stage.
