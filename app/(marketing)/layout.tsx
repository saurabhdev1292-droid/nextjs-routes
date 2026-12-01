export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section style={{ border: "2px solid #f59e0b", padding: 16, borderRadius: 8 }}>
      <small style={{ display: "block", marginBottom: 8, opacity: 0.7 }}>
        ← wrapped by the (marketing) layout — only marketing pages get this box
      </small>
      {children}
    </section>
  );
}
