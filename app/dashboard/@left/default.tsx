export default function LeftDefault() {
  return (
    <aside>
      <h3 style={{ marginTop: 0 }}>LEFT: default.tsx</h3>
      <p>
        This fallback shows up whenever the current URL has no dedicated page
        for the @left slot — like <code>/dashboard/inventory</code>.
      </p>
    </aside>
  );
}
