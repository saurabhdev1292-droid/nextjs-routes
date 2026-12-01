export default function DashboardMain() {
  return (
    <main>
      <h1>Dashboard (main slot)</h1>
      <p>
        This page renders in the default slot. The <code>@left</code> and
        <code> @right</code> pages render <b>at the same time</b> in their
        own slots — all three share this one layout.
      </p>
      <a href="/dashboard/orders">→ switch LEFT to an orders list</a>
    </main>
  );
}
