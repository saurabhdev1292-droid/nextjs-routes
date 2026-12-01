"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

// This is the INTERCEPTING page. The `default` segment catches EVERY
// pending navigation inside this part of the tree, and the page being
// navigated to is handed to us as `children`.
export default function Interception({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // When the user "closes" the modal (link back to /intercept-demo),
  // go back in history so the base page stays put.
  const close = () => {
    if (pathname === "/intercept-demo") {
      history.back();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.4)",
        zIndex: 10,
      }}
    >
      <div
        style={{
          background: "white",
          maxWidth: 480,
          margin: 16,
          padding: 24,
          borderRadius: 12,
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <small style={{ opacity: 0.6 }}>
            intercepted at <code>{pathname}</code>
          </small>
          <Link
            href="/intercept-demo"
            onClick={close}
            style={{ fontSize: 16, opacity: 0.6 }}
            aria-label="Close modal"
          >
            ✕
          </Link>
        </div>
        {/* The actual target page (widgets or gizmos) renders here */}
        {children}
      </div>
    </div>
  );
}
