import Link from "next/link";

// A layout with an @modal slot: `children` is the base page, `modal` is
// whatever the interceptor injects on top of it.
export default function ScopeDemoLayout({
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
      {modal}
    </div>
  );
}
