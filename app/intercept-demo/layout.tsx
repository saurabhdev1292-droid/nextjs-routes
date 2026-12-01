import Link from "next/link";

export default function InterceptDemoLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div>
      <p>
        <Link href="/dashboard">← back to dashboard</Link>
      </p>
      {children}
      {/* The @modal slot: when a navigation is intercepted, its content
          renders here, on top of the base page, instead of replacing it. */}
      {modal}
    </div>
  );
}
