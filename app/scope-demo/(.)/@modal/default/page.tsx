"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

// The (.) prefix on the @modal folder sets the interceptor's REACH:
// "(.)  = match segments on the same level" — here, the /scope-demo level.
// Any pending in-app navigation to that level is caught, and the target
// page arrives as `children`.
export default function DotScopeInterceptor({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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
            intercepted <code>{pathname}</code> by <code>(.)/@modal</code>
          </small>
          <Link
            href="/scope-demo"
            onClick={() => {
              if (pathname === "/scope-demo") history.back();
            }}
            style={{ fontSize: 16, opacity: 0.6 }}
            aria-label="Close modal"
          >
            ✕
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
