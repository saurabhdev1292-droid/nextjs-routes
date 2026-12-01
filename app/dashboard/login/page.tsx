import { Suspense } from "react";
import { loginAction, logoutAction } from "../actions";
import { cookies } from "next/headers";

// Conditional route #1 — this page decides what to show based on a condition:
// if the auth cookie already exists, it renders "logged in"; otherwise the form.
//
// Next 16 note: cookies() blocks static generation unless it's inside <Suspense>,
// so the data access lives in an async inner component.
async function LoginContent() {
  const store = await cookies();
  const isAuthed = store.get("auth")?.value === "granted";

  return isAuthed ? (
    <div>
      <p>You are already logged in.</p>
      <form action={logoutAction}>
        <button>Logout</button>
      </form>
      <a href="/dashboard/protected">→ open the protected page</a>
    </div>
  ) : (
    <div>
      <p>
        <b>Conditional render:</b> the auth cookie is missing, so the form
        shows instead of "logged in".
      </p>
      <form action={loginAction}>
        <button>Login (sets the auth cookie)</button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main>
      <h1>Login (main slot)</h1>
      <Suspense fallback={<p>Checking auth…</p>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
