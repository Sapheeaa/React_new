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
- **TODO:** The `useCharacter` abort guard, persistent detail `Outlet`, character cards, server pagination controls, URL-backed search, About content, and basic 404 page are now in place. Reconcile invalid `page` values with the URL; complete unit/E2E tests at the testing stage.

## 2026-12-20 — Pagination navigation and page review

- **Did:** Recorded the selected pagination navigation approach and reviewed the About/404 pages and current validation status.
- **Options considered:** React Router `Link` destinations versus programmatic navigation with `useNavigate`; considered preserving existing query parameters while changing only `page` and avoiding repeated manual `to` construction. Responsive layout was checked against `docs/TASK.md`; it is not listed as a requirement.
- **Decision & justification:** Use `useNavigate` with a copy of the current `URLSearchParams`, changing only `page` — «при смене страницы нужно сохранить текущие query-параметры (search) и изменить только page. С Link пришлось бы каждый раз собирать to вручную в каждом месте».
- **Concepts explained:** Updating one query parameter from a copied `URLSearchParams` preserves the others.
- **TODO:** About content and a basic 404 route are present. `getPage` displays page 1 for invalid values, but the current route only canonicalizes a missing `page`; invalid values such as `?page=abc` remain in the URL. `pnpm build` passes; Oxlint exits successfully with a `CharactersPage` length warning; `pnpm format` currently fails on `AboutPage.tsx` and `CharactersPage.tsx`. Proceed to the planned test stage after deciding test scope/structure and addressing the URL/format findings.

## 2026-12-20 — Testing approach

- **Did:** Selected the network-mocking and E2E organization approach for the testing stage.
- **Options considered:** Built-in `fetch` mock or MSW for Vitest/RTL; inline selectors or a page-object helper for Playwright; stub the external API with `page.route` or call the live API. Reading: `docs/README.md` → Vitest / RTL and Playwright; `docs/TASK.md` → Features 8–9.
- **Decision & justification:** Use built-in `fetch` mocks because «для теста важна предсказуемость и быстрая проверка результата работы функции, mock fetch не требует лишней зависимости от сети». Use a page-object helper because «это отдельный файл-помощник, в котором собраны все действия с одной страницей» and repeated controls can be located once and reused. Stub the Rick & Morty API with `page.route` because «E2E-тесты должны быть стабильными и не зависеть от публичного API, который периодически отвечает ошибками».
- **Concepts explained:** Unit tests mock the network boundary to make outcomes predictable; a page object can centralize reusable page interactions; route interception makes E2E independent of the live API.
- **TODO:** Implement unit tests for routing, pagination, and detail, plus E2E journeys for pagination, opening/closing detail, search, and 404. The current E2E smoke test needs updating and Chromium must be installed locally to run Playwright.

## 2026-12-20 — 404 and test-stage readiness check

- **Did:** Rechecked the 404 route, page normalization, and current validation/test status.
- **Options considered:** Not a new design choice; verified the implemented routes and compared current tests with the required coverage in `docs/TASK.md`.
- **Decision & justification:** Proceed to the test stage; About content and the 404 page are already implemented. The student considers the page complete and is moving on to tests.
- **Concepts explained:** The current unit smoke test passing does not establish the required routing/pagination/detail coverage; Playwright needs its Chromium browser installed before E2E tests can launch.
- **TODO:** Unit and E2E tests are now implemented and pass; see the 2026-12-21 verification entry for coverage and remaining gaps.

## 2026-12-21 — Full task verification

- **Did:** Compared the project with the published Task 2 requirements and ran harness, lint, formatting, coverage, build (through the E2E web server), and Playwright checks.
- **Options considered:** Not a design decision; assessed each functional and technical requirement against the current source, tests, configuration, and available repository metadata.
- **Decision & justification:** No new implementation decision. The student requested a complete requirement check before considering the task ready.
- **Concepts explained:** Passing aggregate coverage does not itself prove each required user journey is asserted; E2E checks should verify visible results as well as URL changes.
- **TODO:** Current validations: `pnpm verify:harness`; `pnpm lint` (warnings only); `pnpm coverage` (24 tests, 85.71% statements/lines, 83.05% branches, 84.84% functions); `pnpm e2e` (4 tests). `pnpm format` now fails only on the latest `CharacterDetail.test.tsx` edit. Remaining gaps: add a unit test for pagination behavior; strengthen E2E pagination/search assertions to verify visible content changes; provide deployment URL/configuration and PR destination for final confirmation. GitHub PR status could not be checked in this environment.

## 2026-12-21 — Detail loading test updated

- **Did:** Separated the detail loading-state assertion from the character-data assertion.
- **Options considered:** Not a new design decision; reviewed the student's test change against the detail loading requirement.
- **Decision & justification:** The student reported the detail test fix; no separate design choice was requested.
- **Concepts explained:** A loading-state test should render the component with loading state active and assert the loading indicator, separately from the loaded-data state.
- **TODO:** The focused detail test passes (4 tests); full coverage suite passes (24 tests) and coverage thresholds remain met. Run `pnpm format:fix` or format the changed test, then rerun `pnpm format`. Pagination unit coverage, stronger visible-result assertions in E2E pagination/search, and deployment/PR confirmation remain.

## 2026-12-21 — E2E base-path diagnosis

- **Did:** Identified that Playwright navigations starting with `/` bypass the configured `/React_new/` base path; recorded the selected fix approach.
- **Options considered:** Keep `/React_new/` and make E2E navigation relative to `baseURL`, or configure the test build/router for `/`; compared deployment fidelity and avoiding a mismatched test configuration. Reading: `docs/TASK.md` E2E/build requirements and `docs/README.md` Playwright.
- **Decision & justification:** Keep the `/React_new/` base path and use relative E2E navigation — «отому что так тесты проверяют ровно ту сборку, которая уйдёт на деплой, и не дублируют базовый путь».
- **Concepts explained:** A `page.goto` URL beginning with `/` resolves from the origin root, not from the path portion of `baseURL`.
- **TODO:** Update `CharactersPage.goto` and the 404 spec to navigate relative to `baseURL`, then rerun `pnpm exec playwright test`.

## 2026-12-22 — Deployment base path

- **Did:** Aligned Vite's build base, React Router's basename, and Playwright's baseURL/readiness URL with the deployed `/React_new/routing/` location.
- **Options considered:** Keep `/React_new/` and change publishing to place build contents there, or align Vite, React Router, and Playwright with `/React_new/routing/`; compared the publishing workflow's actual destination, asset locations, and whether preview/E2E exercise the deployed path. Reading: `docs/TASK.md` → Technical Requirements, item 5.
- **Decision & justification:** «Деплой кладёт приложение в /React_new/routing/, а не в /React_new/. Поэтому канонический путь — /React_new/routing/».
- **Concepts explained:** Vite's asset base, React Router's basename, and Playwright's baseURL must agree with the deployed directory.
- **TODO:** `pnpm e2e` passes all 4 tests (including the production build/preview); `pnpm verify:harness` passes; `pnpm lint` exits successfully with warnings. `pnpm format` still fails on the pre-existing uncommitted `src/hooks/useCharacter.ts` edit, which was preserved. Verify the live path and nested-route fallback after the next deployment.

## 2026-12-22 — Recovering from a missing results page

- **Did:** Treated search 404s as empty results, exposed unavailable numeric pages as a separate recoverable state, and kept network errors separate. Added an explicit page-1 recovery control that preserves search.
- **Options considered:** Automatically replace an unavailable page with page 1, or show that the requested page is unavailable and let the user navigate back; compared clarity, URL updates, and browser history. Reading: `docs/router.md` → Hooks (`useSearchParams`); `docs/TASK.md` → Features 3 and 5.
- **Decision & justification:** «пользователь явно видит, что такой страницы нет, и сам решает, когда вернуться на первую. URL меняется только после его действия, поэтому исправление остаётся понятным и видимым в истории. При этом сетевые ошибки и пустой поиск остаются отдельными состояниями».
- **Concepts explained:** The API uses HTTP 404 for both a search with no matches and an unavailable page, so the app must interpret the response in request context; network failures stay distinct.
- **TODO:** Complete. `App.test.tsx` stubs `fetch`; RTL covers no matches, page recovery, Prev/Next URL updates, preserved search, and boundary buttons; E2E checks visible results after pagination/search and confirms detail close hides the panel while retaining page/search. `pnpm coverage` passes (30 tests; 88.28% statements, 88.42% lines); `pnpm e2e` passes (4 tests); build/type-check passes through E2E; `pnpm format` and `pnpm verify:harness` pass. `pnpm lint` exits successfully with warnings.
