# watchrr

## 3.7.0

### Minor Changes

- 880c6f5: Pick a colour theme from the header or menu: Signal (the default), Velvet, Blue hour, Phosphor or Silver screen. Each works in light and dark mode, and the logo and browser tab icon take its colours.

### Patch Changes

- 5a6b421: On mobile, page links now live in the burger menu instead of a bottom tab bar.

## 3.6.1

### Patch Changes

- b9d0428: Updated @tanstack/react-query, countries-and-timezones, drizzle-orm, jose, lucide-react, postgres, react, react-dom, @biomejs/biome, @testing-library/user-event, @types/node, @vitest/coverage-v8, postcss, vitest (version-update:semver-major).
- c8a4692: Updated glob from 14.0.4 to 14.0.7 (version-update:semver-patch).
- 4d7ffe6: Updated @mantine/charts, @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-minor).
- d2194d2: Updated minimatch from 11.0.5 to 11.0.10 (version-update:semver-patch).
- bfcb1cf: Updated next from 16.3.8 to 16.4.6 (version-update:semver-minor).

## 3.6.0

### Minor Changes

- c3b66c2: Add an "Already watched" button to Discover recommendations, next to "Not interested".
- cb978f9: Redesign the movie page with a backdrop hero, an in-place trailer, streaming availability, top cast and a "More like this" row.
- 6086639: Redesign the show page to match the movie page. Release delay and snooze options now open from a Settings button in the hero.
- c85b63c: Add an info button to Discover cards that opens a modal with the synopsis, rating, genres, cast, trailer link and streaming availability.

### Patch Changes

- d68251d: Show tooltips on the icon buttons on show, movie, episode and recommendation cards.
- d668745: Credit TMDB in the footer.

## 3.5.0

### Minor Changes

- d4c66cc: Add a Discover page with recommendations based on the movies and shows you follow, using TMDB. Each card says which of your titles led to it, and you can add it with one tap or hide it with "Not interested". Recommendations are cached and refreshed by the daily cron job.

### Patch Changes

- a8dc9b2: Hide the "Unknown" bucket from the stats page genre chart. It was mostly items whose genres were never fetched, such as shows you no longer follow.

## 3.4.1

### Patch Changes

- 61b066b: Use the Alpine base image to make the Docker image smaller.
- 57b2140: Make the Docker image smaller. Run migrations with a bundled script instead of drizzle-kit.

## 3.4.0

### Minor Changes

- 201c610: Store genres for shows and movies on TMDB refresh, show them on the show page, and add a genre breakdown to the Stats page. Existing items pick up their genres on their next refresh; until then they appear as "Unknown" in stats.
- 201c610: Add a movie details page (linked from each movie card) showing genres, runtime and watched status.
- 781390f: Add watch statistics: a Stats page with totals, watch time, backlog, streaks and activity charts, and per-show progress and pace on the show page. Watch times and runtimes are now recorded, so older watches show as "unknown date".

## 3.3.0

### Minor Changes

- 9b81eba: Add session invalidation groundwork: session tokens now carry a per-user version (`users.token_version`) that is checked on authenticated requests and bumped when a password changes.
- a1f22ac: Add a transactional email module (Resend, with a console fallback) configured via `RESEND_API_KEY`, `EMAIL_FROM` and `APP_URL`.
- 8227c69: Add password recovery: "Forgot password?" on sign-in, emailed single-use reset links (60 minute expiry), and a reset page. Resetting a password signs out every existing session. Requires `RESEND_API_KEY` in production (see README); without it the forgot-password page explains reset isn't available.
- 74f888e: Validate email addresses at signup and verify ownership by email. Malformed addresses are rejected (in the form and the API). When `RESEND_API_KEY` is set, new accounts must confirm a single-use, 24 hour link before signing in, with a rate-limited "resend" option, and password reset emails go only to verified addresses. Existing accounts are migrated as verified; instances without email configured are unaffected.

### Patch Changes

- a1f22ac: Add redaction for all secrets in logs, error tracking, etc.

## 3.2.2

### Patch Changes

- fa06d80: Add footer with GitHub link & version.
- 1d23fab: Fix empty gap under the mobile tab bar by only applying the bottom safe-area inset in installed (standalone) mode.
- fa06d80: Improve layout of mobile side menu.

## 3.2.1

### Patch Changes

- 0dacdef: Fix mobile bottom tab bar floating above the bottom of the screen when scrolled to the top

## 3.2.0

### Minor Changes

- 5c2ce48: Paginate the episode, TV show, and movie list APIs and load their pages with infinite scroll. `GET /api/episode`, `/api/tvshow`, and `/api/movie` now return at most 100 rows by default (`limit` up to 500, plus `offset`) and report the total in the `X-Total-Count` header. Search (and show status / snoozed filters) now run server-side.
- 4ae80b1: Refresh the UI:
   - New "signal" pink-red and teal theme with Bricolage Grotesque and Figtree fonts and larger corner radii. Logo has also been update to match.
   - Show, movie and episode cards now display their backdrop art at full strength with a text scrim, and use a 2:3 poster.
   - The header is sticky and translucent, and mobile gets a bottom tab bar.
   - Lists load with card-shaped skeletons and show empty states.
   - Episode day headers read "Today" and "Tomorrow".

### Patch Changes

- c6a7a7f: Updated minimatch, @sentry/nextjs.
- e82c825: Updated glob, @sentry/nextjs.

## 3.1.2

### Patch Changes

- b7a379a: Updated @tanstack/react-query, lucide-react, @types/node, @vitest/coverage-v8, lint-staged, vitest (version-update:semver-minor).
- f8b74b0: Updated @types/luxon (version-update:semver-patch).
- d4574b9, 25b967e, e41428f: Updated @sentry/nextjs (version-update:semver-major).
- ca9b79b: Updated @sentry/nextjs, @types/node (version-update:semver-minor).
- 0c15dea: Updated @sentry/nextjs, @tanstack/react-query, lucide-react (version-update:semver-minor).
- ec9cbad: Updated @sentry/nextjs, @tanstack/react-query, drizzle-kit, drizzle-orm (version-update:semver-patch).
- f04bc57: Updated lucide-react, @biomejs/biome, @vitest/coverage-v8, vitest (version-update:semver-minor).
- acea0e7: Updated lucide-react, @types/node (version-update:semver-minor).
- b4b4440: Updated happy-dom from 20.14.5 to 21.0.4 (version-update:semver-major).
- 7266aae: Updated launch-editor from 2.14.1 to 2.14.2 (version-update:semver-patch).
- 5ef9597, 55ea5bf: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-patch).
- 91dd22d, 9e9cff8: Updated vite from 8.3.0 to 8.3.5 (version-update:semver-patch).

## 3.1.1

### Patch Changes

- 06259b0: Scheduled library updates no longer stop when one movie or show cannot be refreshed—for example when release info is missing or a title is no longer on The Movie Database. The rest of your list still updates as usual.
- cb8c587: Updated @sentry/nextjs, lucide-react, react, @types/react, react-dom, @types/react-dom, @biomejs/biome, @types/node, @types/react, @types/react-dom, happy-dom, lint-staged (version-update:semver-minor).
- 56524b8: Updated lucide-react (version-update:semver-minor).
- ab8404f: Updated lucide-react, @types/node (version-update:semver-minor).
- cc3bddf: Updated @sentry/nextjs, @tanstack/react-query, @biomejs/biome, @types/node (version-update:semver-minor).
- 7a985be: Updated lucide-react, @changesets/cli (version-update:semver-minor).
- 88a4c61: Updated jose, lucide-react, @biomejs/biome, @changesets/cli, @types/react-dom, @vitest/coverage-v8, happy-dom, lint-staged, postcss, vitest (version-update:semver-major).
- 7d90df5: Updated @types/node, @vitest/coverage-v8, vitest (version-update:semver-minor).
- 9a508ef: Updated @testing-library/user-event, @types/node, happy-dom (version-update:semver-minor).
- 56524b8: Updated lucide-react (version-update:semver-minor).
- c7c0318: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-patch).
- 6aa0651: Updated postcss-selector-parser from 7.1.4 to 7.1.6 (version-update:semver-patch).
- 04bf2dd: Updated sharp from 0.35.4 to 0.35.5 (version-update:semver-patch).
- e752a9f: Updated shell-quote from 1.10.0 to 1.12.0 (version-update:semver-minor).
- e719f4d: Updated source-map-js from 1.2.1 to 1.2.2 (version-update:semver-patch).

## 3.1.0

### Minor Changes

- 1566384: Self-hosted installs can turn off new account registration with `ALLOW_SIGNUP=false`. People who already have accounts can still sign in; the signup page explains when registration is closed.
- 3ed5497: API routes now apply per-IP rate limits (login, signup, search, cron, and general API traffic) with `429` responses and `Retry-After` headers.
- 40dc6ed: Centralize session checks in Next.js middleware for app pages and protected API routes, reusing existing JWT cookie validation.
- 91ed58a: Scheduled metadata refresh runs incrementally: only stale titles and shows with recent or upcoming episodes are refreshed (fixed thresholds in code).
- e584ba4: Add show detail pages where you can review episodes by season, mark an entire season as watched in one action, and manage release delay and snooze settings.
- 7a4d226: Add TV show lifecycle status to detail page, and filter the shows list by status.

### Patch Changes

- 03d7c0b: Shared UI components are now included in test coverage reports, so the numbers better reflect real app quality.
- 8441194: Database indexes were added for common episode and subscription lookups so lists and sync jobs stay snappy as your library grows.
- 1176ca4: Updated brace-expansion from 5.0.9 to 5.0.12 (version-update:semver-patch).
- 546bbb4: Updated @sentry/nextjs, lucide-react (version-update:semver-minor).
- 335acc1: Updated @tanstack/react-query (version-update:semver-patch).
- 303c475: Updated lucide-react, @changesets/cli (version-update:semver-minor).
- e4b2074: Updated lucide-react, @biomejs/biome, @testing-library/user-event (version-update:semver-minor).
- 8f4a4c1: Updated @tanstack/react-query, jose, @biomejs/biome, @testing-library/user-event, @types/luxon, happy-dom (version-update:semver-minor).
- 335acc1: Updated @tanstack/react-query (version-update:semver-patch).
- d2c030d: Updated @sentry/nextjs, @tanstack/react-query, lucide-react, @biomejs/biome, @testing-library/react, @types/node, happy-dom, lint-staged (version-update:semver-minor).
- daa0db0: Updated @sentry/nextjs, @tanstack/react-query, lucide-react, @types/node, @types/react-dom (version-update:semver-minor).
- 9884810: Updated fast-uri from 3.1.7 to 3.1.8 (version-update:semver-patch).
- ff571d0: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-patch).
- ff571d0: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-minor).
- 2048c0b: Updated next from 16.3.4 to 16.3.8 (version-update:semver-patch).
- 38514ed: Documentation now covers Node 26 prerequisites, accurate CI workflow names, self-host backups and HTTPS, and a clearer env variable reference.
- 1566384: You can only mark an episode as watched if you follow that TV show. This matches how movies already work and stops watch state from drifting away from your subscriptions.
- 2efff54: Bumps expected PostgreSQL version from 16 to 18.
- 11aca71: Fixed GitHub Actions publish workflow not running for GH Actions-created version tags.
- 03d7c0b: Automated tests now exercise movie and TV show refresh flows end to end (with the movie database mocked), so metadata and episode sync regressions are easier to catch.
- 8441194: Production error monitoring now samples performance traces by default instead of recording every request, which reduces overhead while keeping error reporting the same. Operators can adjust sampling with `SENTRY_TRACES_SAMPLE_RATE` if needed.
- dbc2f45: Add unwatch button to episodes on show detail page.
- b1ddb01: Scheduled refresh and metadata sync now write structured JSON logs (with timing and IDs) so Docker and log tools are easier to search.
- 8a691b0: Optional Umami analytics for production deployments.
- 3ed7606: Fixed cron refresh job failing.

## 3.0.0

### Major Changes

- 8a366bf: Self-host with Docker Compose instead of Vercel.

## 2.0.0

### Major Changes

- 46511bd: Migrates from numeric IDs to UUIDs.

### Minor Changes

- e86b3f1: Add per-show release delay and snooze preferences. Delayed episodes appear on the schedule at their effective date with a status badge; snoozed episodes are hidden from the main timeline and surfaced in a dedicated on-hold section.
- ad0d7f7: Updated API request handlers to automatically log user out if a 401 response is returned.

### Patch Changes

- 7b49884: Updated styling of delays & snoozes for more visual distinction & reduced space.
- d58fc4a: Added CI workflow to automatically create changesets for Dependabot pull requests.
- 373f1db: Updated brace-expansion from 5.0.6 to 5.0.7 (version-update:semver-patch).
- 4550186: Updated brace-expansion from 5.0.7 to 5.0.8 (version-update:semver-patch).
- 4e26cec: Updated brace-expansion from 5.0.8 to 5.0.9 (version-update:semver-patch).
- 274dca9: Updated browserslist from 4.28.2 to 4.28.8 (version-update:semver-patch).
- 62254ba: Updated countries-and-timezones from 3.8.0 to 3.9.0 (version-update:semver-minor).
- 8625064: Updated drizzle-kit from 0.31.1 to 0.31.10 (version-update:semver-patch).
- 9f9b066: Updated @biomejs/biome, @changesets/cli, @testing-library/user-event (version-update:semver-major).
- 3273595: Updated jose (version-update:semver-patch).
- 34fb9d8: Updated @sentry/nextjs (version-update:semver-minor).
- ae24dc4: Updated @biomejs/biome, @testing-library/user-event (version-update:semver-patch).
- 4787ee7: Updated @types/node (version-update:semver-patch).
- 320889b: Updated @sentry/nextjs, @testing-library/jest-dom (version-update:semver-minor).
- 5000713: Updated @biomejs/biome, postcss (version-update:semver-patch).
- 3ec9ead: Updated @biomejs/biome, @types/node, typescript (version-update:semver-major).
- c268f95: Updated lucide-react (version-update:semver-minor).
- 3273595: Updated jose (version-update:semver-patch).
- c268f95: Updated lucide-react (version-update:semver-minor).
- 1d270c4: Updated @sentry/nextjs, @tanstack/react-query, @testing-library/jest-dom (version-update:semver-major).
- 4a0c6f0: Updated @biomejs/biome, @changesets/cli (version-update:semver-patch).
- dcc556a: Updated @sentry/nextjs, lucide-react, happy-dom, lint-staged (version-update:semver-minor).
- 8ee7b72: Updated @sentry/nextjs, lucide-react (version-update:semver-minor).
- 9e6fff3: Updated lucide-react, @types/luxon, @types/node, happy-dom, postcss (version-update:semver-minor).
- 61773f9: Updated @vitest/coverage-v8, vitest (version-update:semver-patch).
- 3fbc6b7: Updated @sentry/nextjs, @tanstack/react-query, lucide-react, next, postgres, @biomejs/biome, @types/node, @vitest/coverage-v8, lint-staged, postcss, postcss-preset-mantine, vitest (version-update:semver-major).
- 2744f40: Updated @sentry/nextjs, lucide-react, lint-staged (version-update:semver-minor).
- dc55ef2: Updated countries-and-timezones (version-update:semver-minor).
- 6cd751b: Updated @tanstack/react-query, react, react-dom, @biomejs/biome (version-update:semver-patch).
- dda257f: Updated jose, happy-dom, lint-staged (version-update:semver-patch).
- a22671f: Updated jose, lucide-react, @types/luxon, @types/react, @types/react-dom, lint-staged (version-update:semver-minor).
- d97505c: Updated @sentry/nextjs, postcss (version-update:semver-minor).
- f98ae45: Updated fast-uri from 3.1.2 to 3.1.4 (version-update:semver-patch).
- ee722a4: Updated fast-uri from 3.1.4 to 3.1.5 (version-update:semver-patch).
- 5ef2a34: Updated fast-uri from 3.1.5 to 3.1.7 (version-update:semver-patch).
- b77a85f: Updated happy-dom from 20.9.0 to 20.10.5 (version-update:semver-minor).
- 785045a: Updated happy-dom from 20.10.5 to 20.10.6 (version-update:semver-patch).
- 54f673c: Updated jose from 6.0.12 to 6.2.3 (version-update:semver-minor).
- 19e93ab: Updated lint-staged from 17.0.5 to 17.0.7 (version-update:semver-patch).
- 0932042: Updated lucide-react from 0.523.0 to 1.20.0 (version-update:semver-major).
- e894ecf: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-minor).
- e894ecf: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-patch).
- e894ecf: Updated @mantine/core, @mantine/hooks, @mantine/modals, @mantine/notifications (version-update:semver-patch).
- d695bbd: Updated @mantine from 9.3.2 to 9.4.1 (version-update:semver-minor).
- 2d963ff: Updated postcss, next.
- 9fd20c9: Updated luxon, @types/luxon (version-update:semver-minor).
- 2d963ff: Updated js-yaml, js-yaml.
- 90b525a: Updated nanoid from 3.3.17 to 3.3.19 (version-update:semver-patch).
- d022005: Updated next from 16.2.10 to 16.2.11 (version-update:semver-patch).
- 74504a0: Updated next from 16.2.6 to 16.2.9 (version-update:semver-patch).
- b740981: Updated next from 16.3.0 to 16.3.4 (version-update:semver-patch).
- cd73cf5: Updated postcss from 8.5.16 to 8.5.18 (version-update:semver-patch).
- f7b7dc5: Updated @sentry/nextjs from 10.58.0 to 10.60.0 (version-update:semver-minor).
- 93469d5: Updated sharp from 0.35.3 to 0.35.4 (version-update:semver-patch).
- d172082: Updated tmdb-ts from 2.0.1 to 2.3.0 (version-update:semver-minor).
- fe07a27: Updated @types/node from 20.19.1 to 25.9.3 (version-update:semver-major).
- 6cd5c08: Updated @types/react-dom from 19.1.6 to 19.2.3 (version-update:semver-minor).
- b4df1c1: Updated typescript from 5.8.3 to 6.0.3 (version-update:semver-major).
- 69550ac: Updated @vercel/analytics from 1.5.0 to 2.0.1 (version-update:semver-major).
- 0645fb9: Updated vitest from 4.1.10 to 4.1.11 (version-update:semver-patch).
- 9f9b066: Bump Node.js requirement to 26 in CI workflows and `.nvmrc` for changesets 3 compatibility.
- 91e8e4f: Improved performance of tests.
- 6630f5b: Added Codecov integration.
- 05fccb4: Improved test coverage and increased thresholds.
- 84c81d5: Updated Mantine from 8.1.2 to 9.3.2.
- ad0d7f7: Updated theme to use device theme by default.

## 1.1.1

### Patch Changes

- 4b780a1: Added tests for media & refresh API routes.
- a8439ae: Added per-file thresholds plus a few minor test improvements.
- dc23a94: Added tests for lib routes, refresher utils, TMDB adapters.
- 6de2e46: Set up test coverage infrastructure and initial thresholds.
- 28c930f: Added tests for shared media UI components.
- 0f1dc9b: Added tests for hooks.
- 53755ff: Added tests for refresher movie & tvshow sync.

## 1.1.0

### Minor Changes

- Replaced Supabase auth with bespoke JWT auth.
- Adds auth routes to API.
- Introduced testing with Vitest. Initially only new changes have tests set up.
- Introduced linting with Biome (replacing ESLint & Prettier).
- Added provisioning of Neon testing branches in pull requests.
- Improved performance of development environment.
- Set up first database migration using Drizzle.
