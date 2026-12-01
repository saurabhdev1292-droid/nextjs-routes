"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Simulated "login": just sets a cookie. A real app would verify a password.
export async function loginAction() {
  const store = await cookies();
  store.set("auth", "granted");
  redirect("/dashboard/protected");
}

// Simulated "logout": removes the cookie and goes back to the login page.
export async function logoutAction() {
  const store = await cookies();
  store.delete("auth");
  redirect("/dashboard/login");
}
