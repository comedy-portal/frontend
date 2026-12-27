# Comedy Portal frontend

Context for agents and new contributors. Read it before changing the code; update it when a rule or a decision changes.

## Product

«Камеди Портал» (https://comedyportal.me) is a Russian-language catalog of stand-up specials and comedy shows: ratings and reviews from users, top lists by year, comedian and group profiles, a blog, subscriptions to comedians with notifications, personal watchlists. The audience is Russian-speaking, inside and outside Russia (Instagram links, and Facebook and Threads links in user profiles, are hidden for visitors from Russia).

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
- CI: `.github/workflows/checks.yml` runs `typecheck`, `lint` and `format:check` on pushes to `master`/`develop` and on pull requests. The build is not in CI: prerendering needs a reachable API.

## Commands

```bash
npm run dev          # dev server (Turbopack)
npm run build        # production build (webpack)
npm run typecheck    # next typegen + tsc --noEmit
npm run lint         # ESLint (src)
npm run format:check # Prettier (src)
```

`.env` comes from `.env.example` and holds only what differs between environments: `NEXT_PUBLIC_WEBSITE_DOMAIN`, `NEXT_PUBLIC_API_DOMAIN` (origins without a trailing slash), `SUPERTOKENS_CONNECTION_URI`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` (empty turns Google Analytics off) and the optional `NEXT_PUBLIC_TEST_USER_COUNTRY` for `/api/edge-geo` in development. Everything else (API base path, assets URL, internal API) is in `utils/constants.ts`, which is also the only place that reads `NEXT_PUBLIC_*` variables. `src/validate-env.ts` checks them on start; a new variable goes into `.env.example`, the schema and `constants.ts` together.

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
    features/dialogs/     dialogs: filters, review form, complaint, content proposal, video sources
    providers/            Redux, toasts, dialogs
  content/blog/           blog articles as data (`BlogArticle`), listed in `index.ts`; `_template.tsx` is the template
  redux/                  store, slices, RTK Query endpoints (`services/<domain>/<domain>.api.ts` + `.types.ts`)
  services/               server-side fetches for server components (`apiFetch`, `authFetch`)
  proxy.ts                the 404 and 308 statuses of pages with a skeleton (see Data flow)
  utils/
    constants.ts          app-wide values (site name, filter limits, the rating scale)
    validation.ts         type guards and shared Yup schemas
    dict/                 configs (data only): content types
    enums/ types/         shared enums and domain types (see Types below)
    filters/              URL filter state per list: parse/build query, sort params, `isXFiltered`
    helpers/              pure logic by domain: urls, authors, dates, plural, rating, metadata, schema-org, ...
    hooks/                shared hooks
    supertokens/          SuperTokens config and `withAuth`
```

## Data flow and rendering

- Server components fetch public data through `src/services` (`apiFetch` turns a 404 into `notFound()`). Never `redirect('/404')`: it answers 307/200 instead of 404.
- A page with a `loading.tsx` starts its response with the skeleton and the 200 status, so its `notFound()` and `permanentRedirect()` cannot change the status any more. `src/proxy.ts` checks the address before that: a missing content, comedian, group, user or top year and an owner's tab of someone else's profile get the 404 page with the 404 status, a content with a wrong type in the address gets the 308 redirect. A new dynamic route under a `loading.tsx` is added there (the matcher and `resolveCanonicalPath`). Navigation inside the site is not checked, so its skeleton appears at once.
- `withAuth({ getAuthData, onUnauth, skeleton, render })` reads the SuperTokens access token from cookies. `onUnauth: 'notFound'` hides personal pages. An expired token never replaces a page with a spinner: the refresh token is sent only to the API, so `TryRefreshComponent` refreshes the session in the browser in the background and then calls `router.refresh()`. Meanwhile a public page is rendered with `isAuth` and the `userId` from the token (not verified, it only picks the controls; the API checks every request itself) and without `data`, the header shows a skeleton instead of the user's menu (`isRefreshing`), and a personal page shows its `skeleton`, the same as in its `loading.tsx`. When there is no session any more (revoked, expired, the user is banned), a public page stays open for a guest and a personal one (`isPersonalPage` in `helpers/urls.ts`, a new personal page is added there) is left for the home page.
- Entity pages (content, comedian, group) and top lists pass the server data as `initialData` to the client feature component: it renders right away (and is in the HTML for search engines), and the RTK Query result replaces it to add the user's own data. Controls that depend on the user's data (subscribe, my rating, watchlist) are hidden while `isAuth && !queryData`.
- Lists with filters keep the filter state in the URL (`utils/filters/*`, `useQueryFilters`). Components that read search params are rendered inside `<Suspense>`.
- The Redux persisted slice (`user`): cookies accepted, recent search queries (only in this browser, cleared on sign in and out; mentioned in the privacy policy). Slices merge with their initial state on load (`autoMergeLevel2`), so a new field gets its default on devices with older saved state. There is no `PersistGate` (it blanked the server HTML); components that read persisted state wait for `useIsRehydrated()`. Signing in or out dispatches `resetSessionState()` (`redux/features/session-actions.ts`): the slice resets what belongs to the session (the recent searches) in memory, and redux-persist saves it; device settings such as the cookie consent stay.
- Analytics (Google Analytics, Yandex Metrika) loads only after the visitor accepts cookies in the banner (`components/features/common/analytics.tsx`). The legal pages (`components/features/legal`) describe what the site collects and who processes it: a change of the data, the analytics, the emails or the account deletion updates them and their date in the same task.
- Backend settings (`GET /settings`, type `SettingsEntity` in `utils/types/settings.ts`): validation limits (username, review, complaint, search), the top-special years (newest first, the first is the current top) and the featured one (see below), the support email, the current year and the app name (SuperTokens is initialized with it in `SuperTokensInit`). They are the only source of these values: the root layout fetches them once and passes them to `SettingsProvider`, client components read `useSettings()`, server components and routes call `getSettings()` and pass what a component needs as props. Do not copy such a value into `constants.ts`; the rating scale (`MIN_RATING`/`MAX_RATING`) stays there because the URL filter parsers need it before any request, and it matches `validation.rating` of the settings.
- The New Year needs no changes in the code: the backend adds the new top and awards the winners of the finished one, and everything here is built from its settings (the tabs of the tops, the footer, the sitemap, the copyright). For the first four weeks of a year `topSpecials.featuredYear` is the finished year: the header, the 404 page and the home page lead to its top, and the home page shows its three winners (`LandingTopWinners`, `getTopWinners`) once they are awarded. Only the article about the winners is written by hand: with the slug `top-3-specials-<year>` it is linked by itself from the banner, the text of the finished top and the award on the pages of the winners (`getTopSpecialArticleUrl`). A year is never written in the code of these places.
- Loading states: every page that waits for data on the server has a `loading.tsx` with a page skeleton (`<Feature>Skeleton` next to the feature), every client list or block that waits for a query shows its own skeleton, and a block that waits only for the user's own data shows a skeleton in its place instead of nothing. A skeleton repeats the markup of what it replaces (the same containers, gaps and grid), so nothing jumps when the data arrives, and all skeletons look the same: the root is `<Skeleton>` (`role="status"`, one pulse; skeletons nested in it stop their own), text on the page is `TextSkeleton` sized to the line height (`variant="card"` on white cards and dialogs), a card (content block, review, subscription) is one `bg-gray-200` block of the card's size whose height follows the same rules as the card (an image at 16:9 grows with the width), and images, buttons and fields are blocks of their exact size. A new skeleton is checked against the real component at a phone, tablet and desktop width. A change of a component that has a skeleton (its fields, blocks, sizes, gaps or text styles, also through a shared UI component such as `Textarea`) updates the skeleton in the same task: find it by the component's name (`<Component>Skeleton`) and through the shared components it uses. Lists show the skeleton while there is no data for the current filters (`currentData`), not on a background refetch or the next page.
- The server Redux store is a module singleton shared by all requests: never put per-request or per-user data into it on the server.
- Mutations are awaited with `.unwrap()`, otherwise errors never reach the `catch`.

## SEO

- Every indexable page sets metadata with `createMetadata({ path, ... })`. The root layout has no canonical or `og:url` on purpose: Next.js inherits metadata, and a canonical in the layout became the canonical of every page. Titles use the template `%s — Камеди Портал`.
- Personal, service and thin pages pass `noindex: true` (follow stays on): `/me/*`, the private profile tabs, user watchlists, users without reviews. `/auth/*` is `noindex, nofollow`.
- The profile (`/users/[username]`) has public tabs (reviews, watchlist) and the owner's tabs (`/subscriptions`, `/settings`, built by `buildUserNav(username, isOwner)`); an owner's tab returns 404 for anyone else. The notifications page (`/me/notifications`) stands alone, without tabs. The profile shows the user's "about" text and social links (`dict/social-apps.ts`: the link is the app's address followed by the username; Facebook, Instagram and Threads are hidden for visitors from Russia, `useAreMetaLinksAllowed`), saved together with the username on the settings tab.
- A user has a unique Latin username («ник» in the texts), the address of the profile, and an optional name in any language, which is not unique (the owner's decisions). The site shows the name instead of the username (`getUserDisplayName` in `helpers/users.ts`), next to reviews alone and in the profile and the header menu with `@username` under it, so namesakes can be told apart. New users get a generated username like `user-482913`. `HeaderNameOffer` opens the dialog with both fields (`UserNameForm`) once, after the registration or at the next visit of a user whose old generated username was replaced; the backend remembers it (`isNameOffered`). Later the owner of a profile without a name has the link «Добавить имя» there. A generated username follows the typed name in Latin letters until the user edits it, a username the user picked is not changed.
- Structured data: `<JsonLd data={...} />` in the route file with builders from `utils/helpers/schema-org.ts` (Movie/TVSeries/PodcastSeries for content, Person, PerformingGroup, BlogPosting, ItemList for tops, BreadcrumbList, FAQPage, WebSite + Organization on the home page). The API does not send the number of ratings of a content and the site does not show it, so the schema of a content has no `aggregateRating`, which requires it. `serializeJsonLd` escapes `<`. Empty fields are dropped by `compact`.
- The cover of a content page and of the random pick on the home page (`features/common/content-cover`) does the first thing the links allow (`getContentPlayback` in `services/content`): plays the YouTube video or playlist in its place, plays the VK video, opens the only other link in a new tab, or opens the `ContentSources` dialog when there are several. With nothing to open it has no button. VK playlists, channels and YouTube videos with embedding turned off are links; private and deleted YouTube videos are not offered. The player loads only after a click. The random pick comes to the browser from the API, so it asks this site for the playback (`GET /api/content/<id>/playback`).
- Whether a YouTube video is available is checked on the server through oEmbed (`services/youtube`) and cached for all visitors with `unstable_cache`: a week for an available video, a day for an unavailable one. When YouTube does not answer, the video counts as available and nothing is cached. VK videos are not checked.
- The metadata of every content page uses «смотреть онлайн» and «бесплатно» (the owner's decision: each page links to the source of the video); only pages with the player say that the video plays on Камеди Портал, the others say where to watch it.
- Security headers are in `next.config.ts`. Only Yandex Metrika may show the site in a frame (its click maps and Webvisor need it).
- URLs are built with `utils/helpers/urls.ts`; the content type in `/content/<type>/<id>` is canonicalized with a 308 redirect, `/content/SPECIAL` redirects to `/content/special`.
- `sitemap.ts` lists static and listing pages; entity pages are in the backend sitemap (`<API_DOMAIN>/public/sitemap.xml`, generated daily by `backend/src/tasks`), both referenced from `robots.ts`.
- Content that must be indexed is rendered on the server and stays in the DOM (FAQ uses `<details>`, `DescriptionBlock` hides the end of a long text with `hidden`, not conditional rendering).

## Code style and principles

This is the owner's accepted code style, aligned with the owner's other projects (the `ts-react-code-style` skill) and adapted to Next.js and Tailwind. Rules in this file win over the skill. Follow them in every change, and follow the nearest existing code when it gives a more specific example.

### Principles

- Code must stay easy for a human to read. Prefer the simplest solution that fully works; no layers, generic abstractions or dependencies for a one-off use.
- Extract a shared helper only when the same logic is repeated (two or more places) or is a business rule worth testing on its own. A single use stays local.
- Business rules live in `utils/` (`helpers/`, `filters/`, `validation.ts`), not in JSX. Components wire data, handlers and layout.
- Data changes go through RTK Query mutations (and Redux slice actions for local UI flags). A component passes its form values or ids to the mutation and handles only the UI around it: toast, closing the dialog. `router.refresh()` is only for changes that the server components render (signing in or out, the username): it renders the whole page on the server again, which the user's own actions do not need. Ratings, reviews, the watchlist and subscriptions update through the RTK Query cache. Request payloads and API shapes are typed in `redux/services/<domain>/<domain>.types.ts`.
- Focused changes over broad rewrites. Preserve local edits and unrelated work; never reset, discard or reformat unrelated files.
- Preserve native browser behavior and accessibility (links stay links, buttons stay buttons, focus and keyboard work).
- Comments explain *why* (a constraint, a browser or framework quirk, a non-obvious decision), never restate the code. Commented-out code is not kept.

### Files and structure

- File names are kebab-case. One component per file. Named exports everywhere except Next.js conventions.
- Route files (`page.tsx`, `layout.tsx`, `route.ts`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `not-found.tsx`) use `export default function`, export `metadata`/`generateMetadata`, fetch the data for the first render, add JSON-LD and render one feature component. Layout files only build the layout. Route params are typed with a local `type Params = Promise<{ … }>`.
- A component's private parts live in its own `components/` folder and are named `<Parent><Part>` in `<parent>-<part>.tsx` (`ContentReviewsFeed` in `content/components/content-reviews/content-reviews-feed.tsx`). A feature's own hooks live in its `hooks/` folder, one file per hook named after it; hooks shared by several features or UI components live in `utils/hooks/` (`use-is-rehydrated.ts`).
- Module order: imports; types and constants (a component's props type last, right above the component); the component or exported functions; private helpers used by them. Stateful modules (Redux slices, the store, providers with their context) keep their setup at the top.
- Imports are grouped as React, third-party, `next/*`, `@/` aliases, CSS, then relative (Prettier's import sorting enforces it). Use `@/` for anything outside the current feature folder; relative imports only inside it.
- `'use client'` only on components rendered by a server component (feature entries, providers, client primitives used from server code); everything a client component imports is client already.

### Shared modules in `utils/`

- `types/` — domain types used by more than one module, one file per domain (`content.ts`, `comedian.ts`, `common.ts` for shared parts). Types used by one feature stay in it; props and slice shapes stay next to their code; API request and response types stay in `redux/services/<domain>/<domain>.types.ts` and reuse the domain types.
- API types match the backend entities and DTOs exactly: the same fields, `| null` where the backend has it, dates as ISO strings (`string`, never `Date`, since they come from JSON), enum values as the API sends them (`ContentType` is upper case; URLs use it in lower case and parsers upper-case it back). A change of a backend entity changes its frontend type in the same task.
- `enums/common.ts` — string enums mirroring backend enums and sets of ids that code references by name (`ContentType`, `Platform`, `SubscriptionType`, `Order`). Sort-by enums of one endpoint stay in its `.types.ts`. Small variant sets are string-literal unions (`'primary' | 'secondary'`), not enums.
- `constants.ts` — app-wide values and any value used by more than one module (site name, filter limits, the rating scale); values the backend owns come from its settings, not from here. No repeated magic numbers or strings. Module-private constants stay in their module.
- `validation.ts` — type guards for untrusted data (URL params, API data, persisted state) and the shared Yup schemas. Validators are pure; do not re-implement a check that exists here.
- `dict/` — configs as data only (content types). Lists built from the backend settings are helpers (`helpers/top-specials.ts`: `buildTopSpecialNav`, `getCurrentTopSpecialYear`, `isTopSpecialYear`, `parseTopSpecialAward`). The config is the single source of its list; functions working with it live in `helpers/` with the same name (`dict/content-types.ts` → `helpers/content-types.ts`). Entries are sorted alphabetically unless the order is shown in the UI.
- `helpers/` — pure logic, one file per domain, named after it (`urls.ts`, `authors.ts`, `dates.ts`, `plural.ts`, `rating.ts`, `metadata.ts`, `schema-org.ts`). Exported functions grouped with `// Section` comments, private helpers last. No generic `common.ts` with domain logic.
- `filters/` — URL filter state of each list: `parse…`/`build…` the query, sort params, `is…Filtered`, and `useQueryFilters`.
- Imports between these modules form no cycles: `types/`, `enums/`, `constants.ts` import nothing from helpers, validation or Redux.

### State and data

- `src/redux/store.ts` holds the store; `redux/features/` the `user` slice, persisted with `redux-persist`; `redux/services/` the RTK Query APIs, one folder per backend domain (`<domain>.api.ts` + `<domain>.types.ts`).
- Read slices with typed hooks and one selector per value: `const isCookieAccepted = useAppSelector(getIsCookieAccepted)`. A selector returns a primitive or a stored reference, never a new array or object. Selectors are named `get…`/`getIs…` and live in the slice.
- Persisted values are unknown until rehydration: components that read them wait for `useIsRehydrated()`.
- Mutations are awaited with `.unwrap()` inside `try/catch`; a component shows a toast when the user must know. Do not call mutations from effects unless the action is the effect's purpose (marking notifications as read).
- Lists with a cursor (`content`, `comedians`, `groups`, `reviews`) are `build.infiniteQuery` with `CURSOR_PAGINATION` from `redux/services/cache.ts`: RTK keeps the cursor per set of filters and, on invalidation, refetches every loaded page in order. Components read `getLoadedItems(currentData)`, `hasNextPage`, `isFetchingNextPage` and call `fetchNextPage()`; they keep no cursor state of their own. The backend cursor is the id of the last item, and the backend order must end with `id` to be stable.
- Tags: a change of the user's own data on a content (rating, review) invalidates `getContentUserDataTags(contentId)` and `USER_PROFILE_TAG` (the profile stats); a watchlist change is fully covered by its optimistic patch, so it invalidates only the watchlist list and `USER_PROFILE_TAG`, and loaded pages of content lists are neither refetched nor reset; a subscription invalidates `getSubscriptionTags(type, id)`, while lists of comedians and groups and the search results are only patched by `patchSubscription`, not refetched. The profile sidebar (`UserSidebar`) reads `usersAPI.getUserByName` with the server data as the initial value and refetches on focus, because the profile layout stays mounted between its tabs. Ratings themselves are recalculated by the backend every 3 hours, so a mutation never needs to update `avgRating`.
- Notifications: the bell asks only for the count of new ones (`getUnreadNotificationsCount`), the page loads the list and marks everything as seen on the server, so all devices of the user agree. `isNew` comes with each notification and stays until the list is fetched again.
- Optimistic updates: a mutation whose result the user sees at once (watchlist, subscription, editing or deleting a review) patches the cache in `onQueryStarted` with the helpers from `cache.ts` (`patchContentUserData`, `patchReviewLists`, `patchSubscription`) and undoes the patches if the request fails; the invalidation then brings the server's version. Creating a review is not optimistic: the dialog waits for the new id.
- Server data of a page comes from `src/services` (`apiFetch`, `authFetch`) and is passed to the client as `initialData`; the query result replaces it (see Data flow).
- Never put per-request or per-user data into the server store (it is a module singleton).

### Naming

- Components and types: PascalCase. Props type is `<Component>Props`, right above the component. `type`, never `interface`; no `I` prefix. A full backend record is `<Name>Entity` (`ContentEntity`, `ComedianEntity`), so it does not collide with components (`Content`, `Comedian`) or `next/link`/`next/image`. Role suffixes: `…Entity`, `…Base` (the short form inside other records), `…Preview`, `…Params` (query params), `…Inputs` (mutation payload), `…Response`, `…FiltersState`, `…Props`, `…Values` (form values).
- Functions and variables: camelCase, named after what they do. Verbs: `build` (a URL, string or JSON-LD object), `parse` (untrusted input to a typed value or `null`), `get`/`resolve` (compute a value), `format` (a value for display: `formatDuration`, `formatComedianName`), `create` (`createMetadata`), `is`/`has` (checks and type guards), `toggle`.
- Constants: UPPER_SNAKE_CASE. Configs in `dict/` keep their established camelCase names (`contentTypesDict`).
- Booleans start with `is`, `has`, `should` or `can`, including state (`const [isOpen, setIsOpen] = useState(false)`) and props (`isAuth`, `isActive`). The one exception is `noindex` in `createMetadata`, which keeps the name of the robots directive.
- Refs end with `Ref` (`rootRef`, `inputRef`).
- Handlers:
  - Callback props start with `on` (`onClose`, `onChange`, `onSelect`); handlers declared inside a component start with `handle`. Nothing else starts with `handle`.
  - Every handler is named after what it does, even when it is the only one, never after the event: `onClick={handleToggleSubscription}`, `onSubmit={handleSaveReview}`, `onChange={handleChangeSearchQuery}`; not `handleClick`, `handleSubmit`, `handleChange`, `handleKeyDown`.
  - Exception: a handler whose only job is to track the state the event reports keeps the event name (`handleFocus`/`handleBlur` setting `isFocused`), also when it forwards the same event to the caller's prop.
  - A handler or callback prop that opens or closes a dialog ends with `Dialog`: `handleOpenComplaintDialog`, `handleOpenReviewCreateDialog`. A handler that does its own job and then closes the dialog is named after its job (`handleSaveReview`).
- `catch (error)` always; event parameters are named `event`.

### Components and props

- Components are arrow functions with destructured props; defaults in the destructuring.
- Props are ordered the same way everywhere (in the type, in the destructuring and in JSX): data and configuration first, then boolean flags, then `className`, then `on…` callbacks; `children` goes first among the data when the component wraps content. When passing props in JSX, follow exactly the order of the component's props type. A `{...spread}` always comes first on any element (`<input {...inputProps} ref={ref} className={…} />`), so the props after it win; `key` and props the type does not declare (DOM attributes passed through, `data-*`, `aria-*`) keep their place after the declared ones.
- Order inside a component: hooks, local state, store values, derived values, effects, handlers, early returns, then JSX. The top is declared in blocks separated by a blank line:
  1. Hooks that are not state or a store, destructured results first (`const { data: content } = …` is a store value, see 3), then the rest sorted alphabetically by hook name, then by variable name (`useDialog()`, `useIsRehydrated()`, `usePathname()`, `useRef()`, `useRouter()`, `useSearchParams()`, `useToast()`).
  2. Local state (`useState`): data first, then booleans; inside each group by importance, alphabetically when nothing matters more.
  3. Store values: `useAppSelector` values (data, then booleans), RTK Query hooks (queries, then mutations), then `useAppDispatch()`.
  4. Derived values.

  A hook that needs a value from a later block moves below that block.

  Functions always come after values: every `const` that is not a function (derived values, `useMemo`) is declared before the first function (handlers, `useCallback`) and the first effect. A value goes below functions only when it is built from them (a context `value` made of `open`/`close`), and a function that an effect uses goes right above that effect.

  ```tsx
  const dialog = useDialog()
  const router = useRouter()
  const toast = useToast()

  const [isToggling, setIsToggling] = useState(false)

  const [subscribe] = subscriptionsAPI.useSubscribeMutation()
  const [unsubscribe] = subscriptionsAPI.useUnsubscribeMutation()
  ```
- Conditional rendering uses `condition ? <X /> : null`, never `&&` (ESLint `react/jsx-no-leaked-render`).
- A `key` always starts with a prefix that says what the item is, followed by its id, another stable value, or the index when there is nothing else: `` key={`content-block-${content.id}`} ``, `` key={`fact-${index}`} ``. Never a bare `key={id}` or `key={index}`.
- JSX contains no multi-line inline functions. Handlers are named functions; an inline arrow only passes arguments to a named handler (`onClick={() => handleSelectCity(city)}`).
- A component variable that holds another component is named `…Component` (`IconComponent`).
- Reuse `components/ui/` and `components/features/common/` before adding a second component with the same purpose. Component names are unique across the project.
- Navigation: `next/link` for links, `useRouter()` from `next/navigation` for navigation after an action. Internal links are built with `utils/helpers/urls.ts`; external links use `ExternalLink` (`target="_blank"` with `rel="noopener noreferrer"`).
- New tabs (the owner's decision): a card opens in a new tab only where the visitor may come back to a list and would lose its loaded pages and scroll position; everywhere else links open in the same tab, which is the default of the shared cards (`ContentBlock`, `ContentBlockRow`, `ComedianBlock`). `shouldOpenInNewTab` is passed only in the content catalog (every link except the category and the year of a card), the tops (every link of a block) and the lists of comedians and groups. The search, the random pick, the profile and the notifications open everything in the same tab. A link to another site always opens in a new tab (the links blocks, facts, blog articles, the footer, the content cover), and a text link there is `ExternalLink` with its icon; brand icons and the cover have no extra icon. Also in a new tab: the links inside forms, so the typed text is not lost (the review rules, the content formats, the legal pages in the sign in form). A link to a page of this site has no icon even when it opens in a new tab; in facts, where addresses are absolute, `getSitePath` (`helpers/urls.ts`) tells such links apart. A dialog closes when its link opens in the same tab (`Dialog`).

### Styles (Tailwind)

- Styles are Tailwind classes in `className`. Class order is kept by `prettier-plugin-tailwindcss`. Conditional classes use `classNames` (`classNames('…', isActive ? '…' : '…', className)` or object syntax); no string concatenation or template literals for classes. Inline `style` only for dynamic values (a computed width, a CSS variable).
- A primitive that takes `className` merges it last, so the caller can extend it.
- Colors: there is no theme and none is planned. Components use Tailwind's default palette (the `gray` scale is the base: `text-gray-950` main text, `text-gray-500` secondary text, `bg-gray-100` page, `bg-white` cards, `border-gray-300` fields; `red-500` errors, `blue-500` links with `hover:text-blue-700`) and the brand value already in `@theme` in `globals.css` (`top`). Component-specific decorative colors (medals, the top-specials gradient) stay in their components as they are. Do not add new color roles or a theme without the owner's request.
- A title of a card that is a link is `text-gray-700 hover:text-gray-950`: a bit lighter at rest, black on hover. When the whole card is one link, the link is a `group` and the title uses `group-hover:text-gray-950`.
- No arbitrary values (`text-[20px]`, `mt-[13px]`) when a scale value fits; an arbitrary value needs a reason (an image or gradient background, a size the scale does not have). 
- A cover or a mark next to an author and a title is exactly as high as the two lines of text: `h-11`/`size-11` (44px) for `text-sm` + `text-base`, `h-10` for two `text-sm`, `h-9` for `text-sm` + `text-xs`. Each line is one line with an ellipsis (`line-clamp-1`, `break-all` where a long word may not fit).
- Shared layout classes live in `globals.css` (`wrapper`, `inner-wrapper-sm`, `inner-wrapper-lg`, `link`); do not repeat their contents in components.
- Tablets are designed for, not left between the phone and desktop layouts: `sm` starts their portrait range (an iPad mini is 744px wide), `lg` the landscape one with the side columns. Lists have at least two columns from `sm`, a page with a side column puts it above the content in two columns, and the header shows the search. Check a layout change at 744, 820 and 1024px.
- Buttons smaller than about 40px (an icon, a text control above a list) get `touch-area` (`globals.css`), which widens the area to tap on touch screens only; the button must be positioned (`relative`).
- Icons come from `lucide-react` (Next.js optimizes its imports, so importing from the package entry is fine) and are named `…Icon`. Sizes go through the `size` prop; icon color is inherited or set with a `text-…` class.
- Images use `next/image` (`ImageWithFallback` for API images); decorative backgrounds may be CSS backgrounds.

### UI primitives (`components/ui/`)

- Small, domain-agnostic building blocks: `Button`, `Input`, `Textarea`, `Radio`, `Switcher`, `Dropdown`, `Dialog`, `Rating`, `RatingBar`, `EmptyMessage`, `LoadMore`, … Anything that knows about content, comedians, the API, Redux or dialogs belongs in `components/features/`.
- A primitive gets all its text through props.
- Visual variants use a `variant` (and `size`) prop with a map from the variant to its classes, not chains of ternaries.
- A primitive that wraps a DOM element accepts its attributes and spreads them first; the rest object is named after the element (`inputProps`, `buttonProps`), and the primitive's own handlers call the caller's handler too.
- Buttons that start a request pass `isLoading` to `Button` (a spinner, the button is disabled and `aria-busy`), not only `disabled`; `Confirmation` does this for its confirm button.
- Values known only in the browser (the visitor's geo, persisted state, `window`) are read after hydration: `useIsClient()` or `useIsRehydrated()`, so the first client render matches the server HTML.
- Texts from the API are never rendered as HTML: facts go through `parseFact` (`helpers/facts.ts`), which keeps only links.
- Accessibility: clickable elements are `<button type="button">` or links, never `div onClick`; `Button` defaults to `type="button"`. Icon-only buttons and links have an `aria-label`. Interactive primitives set `aria-*` state when relevant (`aria-pressed`, `aria-expanded`, `aria-invalid`, `aria-checked`). Decorative images have an empty `alt`.
- Unused props and variants are removed rather than kept "just in case".

### App components (`components/features`, `providers`)

- `components/features/<area>/` — one folder per screen or screen area; the entry component is named after the folder; route files only render it. Feature-only parts go in the feature's `components/` and `hooks/`.
- `components/features/common/` — domain-aware components used by more than one feature (content blocks, search, share, the cookie banner, `seo/JsonLd`). A component used by one feature stays in it.
- `components/features/dialogs/` — one folder per dialog kind (filters, review form, complaint, content proposal, video sources). Dialogs open through `useDialog().open(<X />)`; every opening gets a new `key`, so a dialog never keeps state from an earlier one, and everything it starts with comes in props.
- Controls that manage a card's item (the watchlist bookmark, the subscription bell, the menu of the viewer's own review, the complaint button) sit in the bottom right corner of the card. A card with more than one control hides them all under one three-dots menu (`Dropdown` with `variant="icon"`), each action with an icon and a label; a single control stays a button.
- Sharing (`Share`) is an icon that only phones show: at the right edge of the row with the back link, and in the top right corner of the card in the profile, which has no back link.
- Controls that only users can use (rating, reviewing, the watchlist, subscribing, complaining, proposing content, the "hide watched" filter) are shown to guests too, and a click opens the sign in dialog (`<SignUp />`) instead of the action. Only what makes no sense without an account stays hidden: the notifications bell, the menu of the viewer's own review, the progress of a top list.
- The message of an empty list (`EmptyMessage`) is always two lines about the page it is on: why the list is empty, then what to do or what will appear here («Загляните позже, здесь появятся сохранённые выступления»). The action is a link inside the second line, only where it really helps there. A list hidden by filters shows `FilteredEmptyMessage` with a reset that keeps the sorting. Lists of the viewer's own profile say how to fill them; on someone else's profile the message is about that user, without a sign in link or advice about the viewer's own lists. Where the site has nothing yet, `ContentEmptyMessage` offers to send a link.
- `components/providers/` — React context providers. Each exposes a `use…` hook that throws outside its provider and memoizes its context value.
- Submit and toggle buttons are disabled while their request runs (`isLoading` from the mutation or local `is…ing` state), so a double click does not send twice.
- A component that needs store data only inside a handler reads it there (`store.getState()` through a thunk or the mutation result) instead of subscribing.

### Functions, async code, and errors

- All functions are `const` arrow functions outside `src/app` (ESLint `func-style`), with a block body and explicit `return` unless trivial. `function` declarations only for route files' `export default function`; classes only for custom `Error` types.
- TypeScript is strict; explicit types for data crossing module boundaries (services, helpers, props). Untrusted input (URL params, cookies, persisted state, API data used for logic) is parsed into a typed value or `null`, never trusted as is.
- Fire-and-forget promises are marked with `void` and handle failure: `void promise.catch(error => { console.error('Failed to …', error) })`. A call to the project's own async function that catches its errors inside may be `void`ed without `.catch`.
- Awaited actions are wrapped in `try/catch (error)` with `console.error('Failed to <action>', error)` and a toast (`messages.COMMON_ERROR`) when the user must know.
- Browser-only values (`window`, `localStorage`, `navigator`, the time zone) are read after mount, never during render, so the server HTML matches the first client render.
- Effects clean up their listeners and timers. State is not set synchronously in an effect: derive it during render; when an effect really syncs with the browser, disable the rule on that line with a reason.
- Formatting: Prettier (4 spaces, single quotes, no semicolons, trailing commas, 120 columns, sorted imports, sorted Tailwind classes).
- Objects of texts (message maps, descriptions by type, `metadata` with a long `description`) keep every value on the line of its key, however long: Prettier would move a long string to the next line, so the statement gets `// prettier-ignore` right above it.

  ```ts
  // prettier-ignore
  const MESSAGES: Record<RestoreUserResponse['status'], string> = {
      OK: 'Ваш аккаунт успешно восстановлен. …',
      INVALID_TOKEN_ERROR: 'Похоже, что ссылка для восстановления аккаунта недействительна или истекла. …',
  }
  ```
- Every `if` has braces, even for a single `return`; an `if` is separated from the statements before and after it by a blank line (not needed when it opens or closes a block). ESLint enforces both; `npx eslint --fix` applies them.

### Tests

- **Temporary rule: no tests for now.** There is no test runner yet. Logic worth testing (filters parsing, schema-org builders, URL helpers, plural, dates) is kept pure in `utils/`, so tests can be added later without refactoring. When tests come, they follow the skill: `<file>.test.ts` next to the code, one `describe` per function, behavior-named `it()`.

## Texts and localization

- The site is Russian only, there is no i18n library: user-facing texts are written inline in components (shared ones in `src/messages.ts`). Code, identifiers and comments are in English.
- Russian typography: non-breaking spaces after short words (`&nbsp;` in JSX), «ёлочки», `&mdash;`. The asterisk after a comedian's name marks a foreign agent (explained in the footer); `formatComedianName` adds it.
- A link or bold text inside a sentence never sticks to the words around it. JSX drops a line break next to an element together with the space, so when the text and the element are on different lines, the line ends with `{' '}` (or `&nbsp;` after a short word). ESLint (`no-restricted-syntax`) checks `strong`, `em`, `a` and every `…Link`; for other elements inside a sentence check it yourself, also after replacing a link or moving lines.
- The project name «Камеди Портал» is not declined: «на Камеди Портал», «зрителей Камеди Портал», never «на Камеди Портале», «Камеди Портала».
- Texts for people read as written by a person.
- The word «каталог» is not used in the texts of the site, the legal pages are the only exception. The site is described with a phrase that fits the place («на Камеди Портал собраны стендап и комедийные шоу»), the section with all the content is «страница контента» («На странице контента Вы можете найти…»), and what the site has is «на сайте».
- The totals of the catalog (performances, comedians, groups) and of the site (users, reviews, ratings) are never written in the texts of the site, not even rounded: on pages, in metadata, articles, emails and screenshots. The results of a year that are already published stay as they are.
- No colons or dashes (`—`, `&mdash;`) in texts for people, blog articles and emails included, except where Russian spelling and punctuation require them. No "**term**: explanation" lists; write plain sentences instead.
- Toasts only where the result of an action is not visible on the screen: a request that goes on by email (data copy, account deletion, email change), saved settings, a sent complaint. An action whose result shows by itself (a toggled bookmark or subscription, a removed row, a closed dialog with the updated rating, a success screen) gets no success toast.
- Every action reports a failure with the same text, `messages.COMMON_ERROR` / `messages.COMMON_ERROR_MESSAGE` (in a toast, or inline where the form shows errors). A specific text only when it changes what the user does next: a field error, a wrong or expired code, an invalid link, an account being deleted.

## Blog

- New functionality or a noticeable improvement updates the article that describes it in the same task, or gets a new article when it really matters to the readers. Articles describe only what is released together with them.
- An existing article may be rewritten completely, but its `slug` never changes, and `date` becomes the day of the update. When the owner asks to change an address, the old one gets a permanent redirect in `next.config.ts` and a note in the roadmap (`../backend/ROADMAP.md`) about when to remove it.
- Screenshots (`public/images/screenshots`, also used by the install dialog of the manifest) must match the site. When a change makes them outdated, list them for the owner at the end of the work and make new ones only after a confirmation.
- All articles have one style, the one of the latest articles (`random-pick`, `search`, `watch-online`): a person tells a viewer what they can do and why, in short plain sentences, without officialese, advertising and clichés. The obvious («настройки видите только Вы») and small technical details («буквы „е“ и „ё“ для поиска одинаковые») are left out: a sentence stays only when the reader needs it. The rules of Texts and localization apply.
- Articles are written for search engines too: the words people search for in the title, the description and the first paragraph, `h2` headings that name the topic, links to related articles and pages, a meaningful `alt`. Never at the cost of a natural text.
- An article does not end with a request to write to us: the email and the social networks are in the footer.
- Every article is in `content/blog/index.ts`, `sitemap.ts` is built from it. After adding, renaming or deleting an article check that the sitemap has exactly the existing articles and search both projects and the facts of the catalog for links to the old address.
- The FAQ is written twice, in `components/features/faq/faq.tsx` and in the structured data of `app/(portal)/faq/page.tsx`. They change together, and a new feature that raises questions gets its answer there.

## Packages

- `supertokens-node` and `supertokens-web-js` are pinned to the versions that match the SuperTokens core: do not update them. `supertokens-node` is not imported by the frontend; it is kept on purpose until the owner decides.
- `overrides` in `package.json` replace vulnerable versions of `nodemailer` (in `supertokens-node`) and `serialize-javascript` (in `next-pwa`). Remove an override once its parent package asks for a fixed version itself.
- ESLint stays on 9 and TypeScript on 6 until `eslint-config-next` and its plugins support ESLint 10 / TypeScript 7.
- `next-pwa` 5 forces webpack; replacing it is a separate task.
- Types for `next-pwa` are declared in `src/types/next-pwa.d.ts` (`@types/next-pwa` pulled in a whole copy of next@13).

## Collaboration

- Reply in Russian. Report briefly: what changed, what was kept on purpose and why, what the owner must do, exact check results.
- The owner values careful, context-aware work across the whole affected feature, especially for naming. Make reasonable decisions and finish reversible work without asking for routine confirmation; ask only when information or approval is really missing.
- Do not expand a request into unrelated refactoring.
- This repository is public. Plans of both projects are in the private backend repository, in `../backend/ROADMAP.md`, and notes that are not for the public are in the section "Notes about the frontend" of `../backend/AGENTS.md`. Read both before working on a feature. Plans, business decisions and their reasons are never written here, in the code or in the texts of commits and pull requests of this repository.
- Do not commit or push unless asked. Preserve local edits; focused changes over rewrites.
- After a change run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build`. The build fetches `/settings` from the API while prerendering, so it needs a reachable API (or a local mock).

## Cleanup checklist

When the owner asks for a cleanup (or a review, refactor, or "bring it in order") without more detail, go through every item below for the requested scope (the whole project by default). Apply what is safe, keep behavior unchanged, and report what was changed, what was kept on purpose and why, and what the owner must do. Do not commit.

A cleanup always checks the code against every rule in this file, not only the items listed here: the whole "Code style and principles" section, Data flow, SEO, Texts, and any rule the owner adds later. When the owner gives a new rule, record it in its section and it becomes part of the next cleanup automatically; add it to the list below only when it needs a specific check.

**Packages (`package.json`)**

- Every dependency is imported in code, referenced by configuration (`next.config.ts`, `eslint.config.mjs`, `.prettierrc`, `postcss.config.mjs`, scripts), a required peer of a package we use, or a build/type tool. Remove the rest with `npm uninstall`. Anything the code imports directly is declared; packages that only come in transitively are not.
- `dependencies` hold what the app needs at runtime, including what `next.config.ts` imports (`next-pwa`); build, lint, format and type tools go to `devDependencies`.
- Kept on purpose: `supertokens-node` and `supertokens-web-js` (pinned to the SuperTokens core, not updated), `@types/*`, `typescript`, Prettier plugins, `@tailwindcss/postcss`.
- `npx knip` helps to find unused files, exports and dependencies (it is not a project dependency); `content/blog/_template.tsx` is kept as a template. `features/landing/landing-hero.tsx` and `public/images/promo/comedy-portal.jpg` are kept on purpose: cleanups must not delete them although nothing imports the component.

**Code**

- Remove files that nothing imports.
- An export used only inside its own module stops being exported (except Next.js conventions).
- Remove unused helpers, constants, enum members, types, Redux actions and selectors, RTK Query endpoints, props and component variants.
- Remove unused imports and variables (search, ESLint does not report every case).
- Remove guards the platform already provides and code kept "just in case".

**Styles and assets**

- Colors follow the Styles section: Tailwind palette and the existing `@theme` values; no new theme or color roles.
- Arbitrary values only with a reason.
- Classes merged with `classNames`, `className` of a primitive merged last; static inline styles become classes.
- Remove files in `public/` that neither the code, the manifest nor the metadata references.

**Duplication and consistency**

- Repeated code (two or more places) becomes a shared helper, component, type or constant in the place the rules above define; a single use stays local.
- Bring code in line with this file: naming (handlers named after what they do, `…Dialog` for opening dialogs, `on…` props, `handle…` only for handlers, `is…`/`has…` booleans, `…Ref` refs, `catch (error)`, `event`), prop order (a `{...spread}` first, JSX props in the order of the component's props type), the declaration blocks inside components (hooks, state, store, derived, values before functions), ternary rendering, prefixed keys, `// prettier-ignore` on objects of texts so long strings stay on the key's line, no multi-line inline functions in JSX, arrow functions, braces on every `if`, `// Section` order in `utils/` modules, data-only configs, thin route files, `@/` imports outside the feature folder.

**Loading states and data**

- Every server page that waits for data has a `loading.tsx`, every client list or block has its skeleton, and each skeleton matches its component at a phone, tablet and desktop width (see State and data).
- After a component change, its skeleton still matches it; a change of a shared UI component is checked in the skeletons of every component that uses it.
- Lists with a cursor are infinite queries, mutations invalidate every tag their change affects, and changes the user sees at once are optimistic.

**Potential bugs and performance**

- Go through every flow the cleanup touches looking for bugs that do not show in a quick test: races between async calls (stale responses, double clicks), unawaited or un-`unwrap()`ed mutations, flags that can get stuck when a request fails, effects that run too often or feed themselves, listeners and timers without cleanup, hydration mismatches (browser-only values read during render). Fix what is safe and report the rest.
- Selectors return stable values; derived lists are built once (`useMemo` when they are expensive or passed to memoized children).
- Content for search engines is rendered on the server; client-only rendering is limited to user-specific parts.

**SEO**

- Every indexable page sets metadata with `createMetadata({ path, … })`; personal and thin pages are `noindex`; missing data answers `notFound()`; new entity pages get JSON-LD and breadcrumbs.

**Verification**

- Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run build` (with a reachable API or a local mock). Say what still needs a check in a browser and what could not be verified.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
