export default function OrdersPage() {
  // No @left/page.tsx exists in this segment, so it falls back
  // to the default @left content above.
  return (
    <main>
      <h1>Orders view (main slot)</h1>
      <p>
        This is <code>/dashboard/orders</code> — only the main slot changed.
        The @left and @right slots stayed mounted from the default pages.
      </p>
      <a href="/dashboard">← back to dashboard</a>
    </main>
  );
}
