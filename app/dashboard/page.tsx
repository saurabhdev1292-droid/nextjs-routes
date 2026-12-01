export default function DashboardMain() {
  return (
    <main>
      <h1>Dashboard (main slot)</h1>
      <p>
        This page renders in the default slot. The <code>@left</code> and{" "}
        <code>@right</code> pages render <b>at the same time</b> in their own
        slots — all three share this one layout.
      </p>
      <ul>
        <li>
          <a href="/dashboard/orders">→ /dashboard/orders (switch LEFT to an orders list)</a>
        </li>
        <li>
          <a href="/dashboard/inventory">→ /dashboard/inventory (slots fall back to default.tsx)</a>
        </li>
        <li>
          <a href="/dashboard/login">→ /dashboard/login (conditional render on a cookie)</a>
        </li>
        <li>
          <a href="/dashboard/protected">→ /dashboard/protected (gates itself, redirects when not authed)</a>
        </li>
        <li>
          <a href="/intercept-demo">→ /intercept-demo (intercepting routes — links open in a modal)</a>
        </li>
        <li>
          <a href="/scope-demo">→ /scope-demo (dot-scoped interceptor: (.) same level)</a>
        </li>
      </ul>
    </main>
  );
}
