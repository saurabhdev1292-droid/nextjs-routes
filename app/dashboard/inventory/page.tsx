export default function InventoryPage() {
  return (
    <main>
      <h1>Inventory view (main slot)</h1>
      <p>
        This URL has <b>no</b> matching page in @left or @right, so both slots
        fall back to their <code>default.tsx</code>.
      </p>
      <a href="/dashboard">← back to dashboard</a>
    </main>
  );
}
