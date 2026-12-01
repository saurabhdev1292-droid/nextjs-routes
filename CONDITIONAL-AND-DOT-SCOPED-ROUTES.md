# Conditional Routes & Dot-Scoped Interceptors

Companion to [PARALLEL-ROUTES.md](PARALLEL-ROUTES.md). Covers the two topics
added after the initial cheat sheet: **conditional routes** and the
**dot-notation scope conventions** for intercepting routes.

---

## 1. Conditional Routes

"Not an official term" — it means *a route whose behavior depends on a
condition at request time*. Three shapes are demonstrated in this project:

### a) Conditional render

The route always exists, but shows different content based on state
(`app/dashboard/login/page.tsx`):

```tsx
const isAuthed = store.get("auth")?.value === "granted";
return isAuthed ? <p>Logged in</p> : <form ...>;
```

### b) Conditional gate

The route redirects instead of rendering when the condition fails
(`app/dashboard/protected/page.tsx`):

```tsx
if (!isAuthed) redirect("/dashboard/login");
```

### c) Param-driven redirect

The route checks what's in the URL and bounces to a default
(`app/dashboard/analytics/page.tsx`):

```tsx
// /dashboard/analytics has no report chosen → redirect to the default report
export default function AnalyticsIndex() {
  redirect("/dashboard/analytics/reports/overview");
}
```

This page never renders; it only redirects. Same pattern apps use for
"land on the first item" URLs (e.g. `/settings` → `/settings/general`).

### Rules that apply to all three

- The checks run **server-side**; the auth demo uses a cookie set by server
  actions (`app/dashboard/actions.ts`).
- **Next 16:** `cookies()`, `headers()`, `redirect()` accessed outside
  `<Suspense>` block static generation — wrap the data access in an async
  inner component + `<Suspense>`. Such routes build as `◐` (Partial
  Prerender) instead of `○`.

---

## 2. Dot-Scoped Interceptors (scope conventions)

An intercepting route is a **`default` page inside a slot** (e.g.
`@modal`). A **dot-prefixed folder placed in front of the slot** sets how
far *up the URL tree* the interceptor reaches — i.e. which pending
navigations it is allowed to catch.

| Syntax | Reach | Meaning |
|---|---|---|
| `(.)` | same level | catches segments at the enclosing folder's own depth |
| `(..)` | one level above | catches a parent-level segment |
| `(..)(..)` | two levels above | catches two segments up the tree |
| `(...)` | root app directory | catches everything (broadest) |

**More dots = broader reach.** You add dots when the pages you want to open
in a modal live *higher in the tree* than where your list page lives.

### Folder examples

```
app/files/
└─ (.)/@modal/default/page.tsx        # (.)  → catches /files/<x> (same level)

app/files/products/
└─ (..)/@modal/default/page.tsx       # (..) → reaches up to /files level

app/files/products/orders/
└─ (..)(..)/@modal/default/page.tsx   # (..)(..) → reaches up to the app root

app/
└─ (...)/@modal/default/page.tsx      # (...) → global interceptor for the whole app
```

### Live example in this project

```
app/scope-demo/
├─ page.tsx                 → /scope-demo        (list page with the link)
├─ detail/page.tsx          → /scope-demo/detail (target page)
├─ layout.tsx               (receives children + modal)
└─ (.)/@modal/default/
   └─ page.tsx              ← THE INTERCEPTOR: modal chrome around children
```

Visit `/scope-demo` and click the link:

- **Clicking the link** → the router catches the pending navigation to
  `/scope-demo/detail` (same level as the enclosing folder, so `(.)` matches)
  and injects the detail page into the `@modal` slot. The list page stays
  mounted underneath.
- **Typing the URL directly** → no pending navigation to catch, so you get
  the plain full page (the `@modal` slot renders nothing).

Rules to remember:

1. Only **in-app navigations** are intercepted (link clicks, `router.push`).
   Hard refreshes / fresh deep links are not.
2. The target renders as `children` of the interceptor; the interceptor
   supplies all the chrome (backdrop, close button).
3. If two interceptors cover the same URL, the **narrower scope wins**.
4. Intercepting routes need `deprecated: { looseRouteMatching: true }` in
   `next.config.ts` under strict Turbopack matching (already set).

Files: `app/scope-demo/`, `app/dashboard/analytics/`, `app/dashboard/login/`,
`app/dashboard/protected/`
