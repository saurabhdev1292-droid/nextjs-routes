import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "../actions";

// Conditional route #2 — the route GATES itself on a condition:
// if the auth cookie isn't set, it never renders; you're redirected instead.
//
// Next 16 note: the cookie check must happen in request-time rendering,
// so it lives in an async component inside <Suspense>.
async function ProtectedContent() {
  const store = await cookies();
  const isAuthed = store.get("auth")?.value === "granted";

  if (!isAuthed) {
    // Conditional redirect: /dashboard/protected → /dashboard/login
    redirect("/dashboard/login");
  }

  return (
    <div>
      <p>
        <b>Conditional gate:</b> this page only renders when the auth cookie
        exists. Without it, <code>redirect()</code> sends you to{" "}
        <code>/dashboard/login</code> on the server.
      </p>
      <form action={logoutAction}>
        <button>Logout</button>
      </form>
      <p>
        <a href="/dashboard">← back to dashboard</a>
      </p>
    </div>
  );
}

export default function ProtectedPage() {
  return (
    <main>
      <h1>Protected page (main slot)</h1>
      <Suspense fallback={<p>Checking auth…</p>}>
        <ProtectedContent />
      </Suspense>
    </main>
  );
}
