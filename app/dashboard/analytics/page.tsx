import { redirect } from "next/navigation";

// Conditional route #3 — a param-driven redirect.
// /dashboard/analytics has NO report specified, so the condition
// "a report was chosen" is false → we redirect to the default report.
// This page never renders; it only ever redirects.
export default function AnalyticsIndex() {
  redirect("/dashboard/analytics/reports/overview");
}
