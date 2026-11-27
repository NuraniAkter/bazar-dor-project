<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# bazar-dor

Bangla-language price-tracking app (33 products, 8 categories): Next.js 16 App Router + React 19, Better Auth (MongoDB), HeroUI v3, Tailwind v4. UI copy is Bengali (`<html lang="bn">`).

## Commands

- `npm run dev` — Turbopack dev server on `http://localhost:3000`. Browser console errors are forwarded to the terminal.
- `npx tsc --noEmit` — the only verification gate. There is no ESLint, Prettier, test setup, or CI; `next lint` was removed in Next 16 and `next build` no longer lints. It currently passes clean.
- `npm run build`, `npm start`.
- Running `next dev` also rewrites the managed block above and may append a `nextjs-agent-feedback` block (`experimental.agentFeedback` is on in `next.config.ts`). Keep both blocks; deleting them just recreates the diff.
- With the dev server running, `/_next/mcp` exposes `get_routes`, `get_compilation_issues`, and `compile_route` — cheaper than a full build for checking a route compiles (docs: `node_modules/next/dist/docs/01-app/02-guides/mcp.md`).

## Layout

- `src/app` — routes: `/`, `/category/[slug]`, `/product/[slug]`, `/profile`, `/profile/update`, `/signin`, `/signup`. `src/lib` — data + auth modules; `src/components` — all UI components; `src/types/bazardor.ts` — API types. `@/*` maps to `src/*`.
- `src/app/layout.tsx` is async and awaits `getCategories()` + `getProducts()` on every page render, then passes them to `Navbar` and `PriceTicker`. Product/category data is therefore already available to any page via the helpers below — don't re-fetch it raw.
- `src/lib/bazardor.ts` — the data layer over the remote API (see below). All helpers try/catch, use `next: { revalidate: 60 }`, and return `[]`/`null` on any failure. Add new reads here rather than inline `fetch`.
- `src/lib/format.ts` — Bangla display helpers (`toBanglaDigits`, `formatBanglaNumber`, `formatBanglaPrice`, `getUnitBn`, `getChangeBadgeClasses`, `getBanglaTodayDate`). Use these for all numbers/prices/units; raw digits in UI are a bug.
- `src/lib/auth.ts` — server `betterAuth()` instance. It constructs one `MongoClient` at module scope with `mongodbAdapter`; import it instead of opening clients per request.
- `src/lib/auth-client.ts` — browser client: a single `createAuthClient()` with `signIn`/`signUp`/`signOut`/`updateUser`/`useSession` destructured from it.
- `src/app/api/auth/[...all]/route.ts` — Better Auth handler via `toNextJsHandler`; don't add per-endpoint auth routes.

### Protected pages

Server components check the session directly and redirect with a `callbackUrl` (read by `SignInForm` via `useSearchParams`):

```ts
const session = await auth.api.getSession({ headers: await headers() });
if (!session?.user) redirect(`/signin?reason=auth&callbackUrl=${encodeURIComponent(path)}`);
```

Used by `/product/[slug]`, `/profile`, `/profile/update`. `notFound()` for missing data (see `src/app/product/[slug]/page.tsx`).

## Env

`.env` is gitignored but present locally: `MONGO_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. `MONGO_URI` is required — `src/lib/auth.ts` builds the `MongoClient` at import, so a missing URI throws immediately. Only Google social login exists; there is no GitHub provider.

Only `NEXT_PUBLIC_*` vars reach the browser, so `process.env.BETTER_AUTH_URL` in `auth-client.ts` is `undefined` client-side and Better Auth falls back to same-origin.

## Data API

Product/category data comes from a remote JSON API — there is no local data layer or fixture.

- Base `https://api.api-store.workers.dev/api/bazardor`; 33 products, 8 categories. Product fields: `id, slug, nameBn, category, categoryNameBn, categoryIcon, unit` (`kg|litre|dozen|piece`), `image, today, yesterday, lastWeek, lastMonth, change{dir, pct}, markets[{market, division, min, max}]`.
- Filter query matches **any field**: `?category=chal`, `?slug=sorno-machi-chal` (returns a 1-element array — use this for slug→product lookup), `?unit=dozen`. `/products/:id` is id-only (and returns the full product) — it cannot take a slug.
- Misses come in two forms, neither of which rejects the fetch: path lookups (`/products/99999`, `/categories/nope`) answer **HTTP 404** `{"error":"Not found"}`; query filters (`?slug=…`, `?category=…`) answer **HTTP 200 with `[]`**. Branch on `res.ok` *and* on array length, then render a 404/empty state instead of letting the page throw.
- `ratelimit-limit: 100`; responses advertise `cache-control: immutable` with `s-maxage=31536000`. Don't rely on that — prices change, so set explicit `next: { revalidate }` (or `no-store`) on reads.
- CORS is `access-control-allow-origin: *`, so browser-side fetches are also allowed.
- `image` and `categoryIcon` are emoji characters, not URLs — render as text, never through `next/image`.
- `public/bazar-hero.png` and `public/logo-icon.png` already exist; don't regenerate them.

## Next 16 / React 19 specifics

- Request APIs are async-only: `await params`, `await searchParams`, `await cookies()`, `await headers()`.
- Route types are generated globals (`LayoutProps<"/">`, `PageProps<"/x">`) from `.next/types` and `.next/dev/types`; run `next dev`/`next build` before typechecking a newly added route or `tsc` fails on an unknown global.
- `middleware.ts` is renamed to `proxy.ts` (export `proxy`); `next/image` defaults and `revalidateTag` (now needs a `cacheLife` argument) changed in 16. (No proxy/middleware file exists in this repo yet.)
- Turbopack is the default bundler; bundler config goes under `turbopack` in `next.config.ts`, not `webpack`.
- React Compiler is enabled (`reactCompiler: true`) — don't hand-add `useMemo`/`useCallback` for memoization.

## Styling: HeroUI v3, not v2

- No `HeroUIProvider`, no `@heroui/theme`, no `framer-motion`. v2/NextUI knowledge does not apply here.
- `src/app/globals.css` must keep `@import "tailwindcss";` before `@import "@heroui/styles";`.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader configured in `next.config.ts`; there is no `postcss.config` or `tailwind.config` — don't add one.
- Components are compound (`<Card><Card.Header>…`, `<Chip.Label>`, `<Table.ScrollContainer>`), not flat props. Read `node_modules/@heroui/react/docs/llms.txt` and the matching component page before using an unfamiliar component.
