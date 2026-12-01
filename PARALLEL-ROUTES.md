# Next.js App Router — Routing Concepts Cheat Sheet

Covers the concepts demonstrated in this project (Next 16 + Turbopack). Each section
links to the actual files so you can read the working code next to the theory.

---

## 1. Route Groups `(group)` — "parallel routes"

**What:** Parenthesized folders organize code **without affecting the URL**.

```
app/
└─ (marketing)/            ← parens are NOT part of the URL
   ├─ layout.tsx            ← orange box wraps ONLY these pages
   ├─ page.tsx             → /
   └─ products/
      ├─ page.tsx          → /products
      └─ [product]/page.tsx → /products/shoes, /products/socks, ...
```

**Key points**

- `(marketing)` and `(account)` can sit side by side with **no URL conflict** —
  each gets its own layout that applies only to its pages.
- Classic use: split the app into UX groups (marketing vs. app/dashboard)
  that need different layouts but share the same URLs.
- The group folder is invisible to the router; only its *children* become URL segments.

Files: `app/(marketing)/`, `app/account/`

---

## 2. Parallel Slots `@slot`

**What:** A folder named `@something` is a **named slot** in a layout.
Multiple slots render **at the same time** on one page.

```
app/dashboard/
├─ layout.tsx              ← declares the slots: left, right, children
├─ page.tsx               → /dashboard        (main slot)
├─ @left/
│  ├─ page.tsx            → /dashboard        (left slot)
│  └─ orders/page.tsx     → /dashboard/orders (left slot)
├─ @right/
│  ├─ page.tsx            → /dashboard        (right slot)
│  └─ orders/page.tsx     → /dashboard/orders (right slot)
├─ orders/page.tsx        → /dashboard/orders (main slot)
└─ inventory/page.tsx     → /dashboard/inventory (main slot)
```

**Key points**

- The layout receives one prop per slot: `@left` → `left`, `@right` → `right`,
  and the main slot → `children` (see `app/dashboard/layout.tsx`).
- All slots mount **simultaneously** — navigating `/dashboard/orders` swaps
  the content of *each* slot without unmounting the layout.
- Subsegments live **inside** the slot folder: `@left/orders/page.tsx`,
  not `orders/@left/page.tsx` (the nested form breaks strict matching).

Files: `app/dashboard/layout.tsx`, `app/dashboard/@left/`, `app/dashboard/@right/`

---

## 3. Slot Fallbacks `default.tsx`

**What:** When a URL has no dedicated page in a slot, the slot falls back
to `default.tsx` — "set a sensible default, override per-route."

Resolution order for a URL and a slot:

1. Exact match — e.g. `@left/orders/page.tsx` for `/dashboard/orders` ✅
2. Otherwise — `@left/default.tsx`

| URL | main | @left | @right |
|---|---|---|---|
| `/dashboard` | `page.tsx` | `@left/page.tsx` | `@right/page.tsx` |
| `/dashboard/orders` | `orders/page.tsx` | `@left/orders/page.tsx` | `@right/orders/page.tsx` |
| `/dashboard/inventory` | `inventory/page.tsx` | **`@left/default.tsx`** | **`@right/default.tsx`** |

**Build rule (Turbopack strict matching):** *every* URL must resolve in
**every** sibling slot, otherwise the build fails with
"Parallel route slots cannot render the same URLs". A slot can satisfy the rule
with a `default.tsx` that even renders `null`.

Files: `app/dashboard/@left/default.tsx`, `app/dashboard/@right/default.tsx`

---

## 4. Conditional Routes

Not an official Next.js term — it means *a route whose behavior depends on a
condition* (most often: an auth check). Two shapes:

**a) Conditional render** — the route always exists, but shows different
content depending on state (`app/dashboard/login/page.tsx`):

```tsx
const isAuthed = store.get("auth")?.value === "granted";
return isAuthed ? <p>Logged in</p> : <form ...>;
```

**b) Conditional gate** — the route redirects instead of rendering
(`app/dashboard/protected/page.tsx`):

```tsx
if (!isAuthed) redirect("/dashboard/login");
```

**Key points**

- The check runs **server-side**; the auth lives in a cookie set by a
  server action (`app/dashboard/actions.ts`).
- **Next 16 rule:** `cookies()`, `headers()`, `redirect()` etc. block static
  generation unless accessed inside an async component wrapped in
  `<Suspense>`. That's why both pages split into a static shell +
  `<Suspense>`-wrapped inner component. Such routes build as `◐`
  (Partial Prerender) instead of `○`.

Files: `app/dashboard/login/`, `app/dashboard/protected/`, `app/dashboard/actions.ts`

---

## 5. Intercepting Routes

**What:** A route can "catch" a pending navigation and render the target
page **in place** (typically a modal) instead of replacing the screen.

```
app/intercept-demo/
├─ layout.tsx            ← renders {children} + {modal}
├─ page.tsx             → /intercept-demo (the base page with the links)
├─ widgets/page.tsx     → /intercept-demo/widgets (target page)
├─ gizmos/page.tsx      → /intercept-demo/gizmos (target page)
└─ @modal/
   ├─ default/page.tsx  ← THE INTERCEPTOR: modal chrome around `children`
   └─ default.tsx       ← null fallback
```

**How it works**

1. On `/intercept-demo`, clicking a link normally navigates away.
2. The router sees the pending URL is covered by the intercepting route
   `@modal/default` → instead of navigating, it **injects the target page
   into the `@modal` slot**.
3. The base page stays mounted underneath; the target page is unaware it's
   inside a modal — all the chrome (backdrop, ✕) comes from the interceptor.

**Direct URL vs. intercepted**

- Click the link on `/intercept-demo` → widgets renders **in a modal**.
- Type `/intercept-demo/widgets` in the address bar → no pending navigation
  to intercept, so you get the plain full page (`@modal` renders its
  `null` fallback).

**Config gotcha:** intercepting routes intentionally violate the
"every URL must match in every slot" rule, so strict Turbopack matching
rejects them. The build error itself suggests the fix, which is enabled in
`next.config.ts`:

```ts
deprecated: { looseRouteMatching: true }
```

Files: `app/intercept-demo/`, `next.config.ts`

---

## 6. One-line Summary

| Concept | Syntax | URL effect | Renders |
|---|---|---|---|
| Route group | `(group)/` | ignored | groups code, shares layouts |
| Parallel slot | `@slot/` | ignored | multiple areas at once |
| Slot fallback | `default.tsx` in a slot | — | used when no exact match |
| Conditional route | `redirect()` on a check | changes behavior | content depends on state |
| Intercepting route | `@modal/default` | caught on navigation | target page in place (modal) |

Try it: `npm run dev` → start at `/` → follow the links on each page.
