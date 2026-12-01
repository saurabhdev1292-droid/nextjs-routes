export default function DashboardLayout({
  children,
  left,
  right,
}: {
  children: React.ReactNode;
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr 1fr", gap: 12, padding: 16 }}>
      {/* slot: @left */}
      <section style={{ border: "2px solid #10b981", padding: 12, borderRadius: 8 }}>
        <h2 style={{ marginTop: 0, fontSize: 16 }}>LEFT slot</h2>
        {left}
      </section>

      {/* default slot: the main page.tsx */}
      <section style={{ border: "2px solid #6366f1", padding: 12, borderRadius: 8 }}>
        <h2 style={{ marginTop: 0, fontSize: 16 }}>MAIN slot</h2>
        {children}
      </section>

      {/* slot: @right */}
      <section style={{ border: "2px solid #ef4444", padding: 12, borderRadius: 8 }}>
        <h2 style={{ marginTop: 0, fontSize: 16 }}>RIGHT slot</h2>
        {right}
      </section>
    </div>
  );
}
