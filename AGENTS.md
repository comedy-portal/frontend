# Comedy Portal frontend

Context for agents and new contributors. Read it before changing the code; update it when a rule or a decision changes.

## Product

«Камеди Портал» (https://comedyportal.me) is a Russian-language catalog of stand-up specials and comedy shows: ratings and reviews from users, top lists by year, comedian and group profiles, venues, a blog, subscriptions to comedians with notifications, personal watchlists. The audience is Russian-speaking, inside and outside Russia (Instagram links are hidden and the Tripadvancer banner is not shown for visitors from Russia).

The repository `comedy-portal` has two projects:

- `frontend/`: this Next.js app.
- `backend/`: NestJS + Prisma + PostgreSQL API (`/api/v1/...`), SuperTokens auth, cron tasks (ratings, YouTube stats, the sitemap of entity pages). Look there for API contracts: controllers and DTOs in `backend/src/<domain>/`, enums in `backend/prisma/schema.prisma`.

## Stack

- Next.js 16 (App Router, React 19, webpack build because of `next-pwa`), TypeScript 6 strict.
- Tailwind CSS 4 (configured in `src/app/globals.css` with `@theme`, no `tailwind.config`), `classnames`.
- Redux Toolkit + RTK Query for client data, `redux-persist` for a few UI flags.
- SuperTokens (`supertokens-web-js` on the client, JWT check with `jsonwebtoken` + `jwks-rsa` on the server).
- Formik + Yup for forms.
- Deploy: Vercel (`.github/workflows/deploy.yml`, manual dispatch). Node 22.

## Commands

```bash
npm run dev          # dev server (Turbopack)
npm run build        # production build (webpack)
npx tsc --noEmit     # types
npm run lint         # ESLint (src)
npx prettier --check src
```

`.env` comes from `.env.example`; `src/validate-env.ts` checks the variables on start.

## Code map

```
src/
  app/                    routes only: metadata, data for the first render, JSON-LD; they render a feature component
    (portal)/             pages with the header and footer
    (auth)/auth/          pages opened from emails (noindex)
    sitemap.ts robots.ts manifest.ts
  components/
    ui/                   domain-agnostic primitives (Button, Input, Dropdown, Rating, Dialog, ...)
    features/<area>/      one folder per screen area, entry component named after the folder
    features/common/      domain-aware parts used by several areas (content blocks, search, share, seo/JsonLd)
    features/dialogs/     dialogs: filters, review form, complaint
    providers/            Redux, toasts, dialogs
  content/blog/           blog articles as data (`BlogArticle`), listed in `index.ts`; `_template.tsx` is the template
  services/               server-side fetches for server components (`apiFetch`, `authFetch`)
  utils/
    constants.ts          app-wide values (site name, contact email, top-special years, filter limits)
    validation.ts         type guards and shared Yup schemas
    dict/                 configs (data only): content types, top-special navigation
    enums/ types/         shared enums and domain types (`I…` names, see below)
    filters/              URL filter state per list: parse/build query, sort params, `isXFiltered`
    helpers/              pure logic by domain: urls, authors, dates, plural, rating, metadata, schema-org, ...
    hooks/                shared hooks
    redux/                store, slices, RTK Query endpoints (`services/<domain>/<domain>.api.ts` + `.types.ts`)
    supertokens/          SuperTokens config and `withAuth`
```

## Data flow and rendering

- Server components fetch public data through `src/services` (`apiFetch` turns a 404 into `notFound()`). Never `redirect('/404')`: it answers 307/200 instead of 404.
- `withAuth({ getAuthData, onUnauth, render })` reads the SuperTokens access token from cookies. `onUnauth: 'notFound'` hides personal pages. An expired token renders `TryRefreshComponent`, which refreshes the session on the client.
- Entity pages (content, comedian, group, venue) and top lists pass the server data as `initialData` to the client feature component: it renders right away (and is in the HTML for search engines), and the RTK Query result replaces it to add the user's own data. Controls that depend on the user's data (subscribe, my rating, watchlist) are hidden while `isAuth && !queryData`.
- Lists with filters keep the filter state in the URL (`utils/filters/*`, `useQueryFilters`). Components that read search params are rendered inside `<Suspense>`.
- Redux persisted slices (`app`, `user`): banner closed, cookies accepted, last seen notification. There is no `PersistGate` (it blanked the server HTML); components that read persisted state wait for `useIsRehydrated()`.
- The server Redux store is a module singleton shared by all requests: never put per-request or per-user data into it on the server.
- Mutations are awaited with `.unwrap()`, otherwise errors never reach the `catch`.

## SEO

- Every indexable page sets metadata with `createMetadata({ path, ... })`. The root layout has no canonical or `og:url` on purpose: Next.js inherits metadata, and a canonical in the layout became the canonical of every page. Titles use the template `%s — Камеди Портал`.
- Personal, service and thin pages pass `noindex: true` (follow stays on): `/me/*`, `/links`, user watchlists, users without reviews. `/auth/*` is `noindex, nofollow`.
- Structured data: `<JsonLd data={...} />` in the route file with builders from `utils/helpers/schema-org.ts` (Movie/TVSeries/PodcastSeries for content, Person, PerformingGroup, EventVenue, BlogPosting, ItemList for tops, BreadcrumbList, FAQPage, WebSite + Organization on the home page). `serializeJsonLd` escapes `<`. Empty fields are dropped by `compact`.
- URLs are built with `utils/helpers/urls.ts`; the content type in `/content/<type>/<id>` is canonicalized with a 308 redirect, `/content/SPECIAL` redirects to `/content/special`.
- `sitemap.ts` lists static and listing pages; entity pages are in the backend sitemap (`<API_DOMAIN>/public/sitemap.xml`, generated daily by `backend/src/tasks`), both referenced from `robots.ts`.
- Content that must be indexed is rendered on the server and stays in the DOM (FAQ uses `<details>`, not conditional rendering).

## Code style

The owner's general rules (skill `ts-react-code-style`) apply, with these project adaptations:

- **Files and exports**: kebab-case files, one component per file, named exports. Route files (`page.tsx`, `layout.tsx`, `route.ts`, `sitemap.ts`, ...) use `export default function` and only render feature components. Blog articles are named exports collected in `content/blog/index.ts`.
- **Functions**: `const` arrow functions everywhere outside `src/app` (ESLint `func-style`). Exported functions first, private helpers at the end of the file.
- **Types**: `type`, never `interface` (ESLint). Domain types keep the `I` prefix (`IContent`, `IComedian`, `ILink`, ...) on purpose: without it they collide with component names (`Content`, `Comedian`, `Venue`) and with `next/link`, `next/image`. New non-entity types have no prefix.
- **Components**: props type `<Component>Props` right above the component, destructured props with defaults, prop order data → booleans → `className`/style → `on…` callbacks (also in JSX). Handlers are `handle<Action>` named after what they do (`handleSaveReview`, `handleOpenComplaintDialog`), callback props start with `on`. Conditional rendering is `cond ? <X /> : null` (ESLint `react/jsx-no-leaked-render`). Keys always have a prefix: ``key={`content-block-${id}`}``.
- **'use client'** only on components rendered by a server component; files imported by client components are client already.
- **Styles**: Tailwind classes; colors by role in `@theme` (`bg-top`, `bg-tripadvancer`), not raw hex in components. The `base`/SCSS rules of the general skill do not apply (no SCSS modules here). Inline `style` only for dynamic values.
- **Accessibility**: clickable elements are `<button type="button">` or links, never `div onClick`; icon-only buttons have `aria-label`. `Button` defaults to `type="button"`.
- **Async and errors**: `try/catch (error)` with `console.error('Failed to <action>', error)` and a toast (`messages.COMMON_ERROR`) when the user must know. Fire-and-forget calls are `void`ed.
- **Every `if` has braces and blank lines around it** (ESLint `curly`, `padding-line-between-statements`). Prettier: 4 spaces, single quotes, no semicolons, 120 columns, sorted imports.
- **Business rules** live in `utils/` (filters, helpers), components only wire data and UI. Reuse `utils/helpers/urls.ts`, `content-types.ts`, `authors.ts`, `dates.ts`, `plural.ts` instead of building strings in components.

## Texts and localization

- The site is Russian only, there is no i18n library: user-facing texts are written inline in components (shared ones in `src/messages.ts`). Code, identifiers and comments are in English.
- Russian typography: non-breaking spaces after short words (`&nbsp;` in JSX), «ёлочки», `&mdash;`. The asterisk after a comedian's name marks a foreign agent (explained in the footer); `formatComedianName` adds it.
- Texts for people read as written by a person.

## Packages

- `supertokens-node` and `supertokens-web-js` are pinned to the versions that match the SuperTokens core: do not update them. `supertokens-node` is not imported by the frontend; it is kept on purpose until the owner decides.
- ESLint stays on 9 and TypeScript on 6 until `eslint-config-next` and its plugins support ESLint 10 / TypeScript 7.
- `next-pwa` 5 is unmaintained (it forces webpack and brings old Workbox with audit warnings); replacing it with Serwist is a separate task.
- Types for `next-pwa` are declared in `src/types/next-pwa.d.ts` (`@types/next-pwa` pulled in a whole copy of next@13).

## Collaboration

- Reply in Russian. Report briefly: what changed, what was kept on purpose and why, what the owner must do, exact check results.
- Do not commit or push unless asked. Preserve local edits; focused changes over rewrites.
- After a change run `npx tsc --noEmit`, `npm run lint`, `npx prettier --check src` and `npm run build`. The build fetches `/settings` from the API while prerendering, so it needs a reachable API (or a local mock).

### Temporary rules

- **No tests for now.** There is no test runner in the project yet; logic worth testing (filters parsing, schema-org builders, url helpers, plural) is kept pure in `utils/` so tests can be added later without refactoring.

## Cleanup checklist

When asked for a cleanup, check the scope against the rules above and the general skill:

- Packages: every dependency is imported, used by config/scripts or is a required peer/type package; directly imported packages are declared; dev/prod sections are right (anything `next.config.ts` imports at runtime stays in `dependencies`).
- Unused files, exports, enum members, props, assets (`npx knip` helps; it is not a project dependency).
- Duplicated logic goes to `utils/helpers` or a shared component.
- Naming, handlers, prop order, keys, ternaries, `type` vs `interface`, arrow functions, braces.
- Potential bugs: unawaited or un-`unwrap()`ed mutations, double submits, effects without cleanup, hydration mismatches (browser-only values read during render), stale closures.
- SEO: metadata with `path`, JSON-LD for new entity pages, `notFound()` for missing data, content rendered on the server.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
