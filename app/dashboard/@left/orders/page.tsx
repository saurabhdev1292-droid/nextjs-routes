export default function LeftOrders() {
  return (
    <aside>
      <h3 style={{ marginTop: 0 }}>Orders list</h3>
      <ul>
        <li>#1001 — shoes</li>
        <li>#1002 — socks</li>
        <li>#1003 — shoes</li>
      </ul>
      <p>
        This is <code>@left/orders</code> — a different page loads into the
        LEFT slot when the URL is <code>/dashboard/orders</code>.
      </p>
    </aside>
  );
}
