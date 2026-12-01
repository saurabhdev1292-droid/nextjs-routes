export default function InterceptDemoIndex() {
  return (
    <main>
      <h1>Intercepting routes demo</h1>
      <p>
        Click any link below. The navigation is <b>intercepted</b> by the{" "}
        <code>@modal</code> segment, so the target page opens in a modal over
        this page instead of replacing it.
      </p>
      <ul>
        <li>
          <a href="/intercept-demo/widgets">→ /intercept-demo/widgets (opens in a modal)</a>
        </li>
        <li>
          <a href="/intercept-demo/gizmos">→ /intercept-demo/gizmos (opens in a modal)</a>
        </li>
      </ul>
    </main>
  );
}
