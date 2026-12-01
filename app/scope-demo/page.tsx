export default function ScopeDemoIndex() {
  return (
    <main>
      <h1>Dot-scope intercepting demo</h1>
      <p>
        The interceptor below lives at{" "}
        <code>app/scope-demo/(.)/@modal/default</code> — the{" "}
        <b>(.)</b> prefix means "match segments on the <i>same level</i> as the
        enclosing folder" (the /scope-demo level).
      </p>
      <p>
        So clicking the link below is intercepted: the detail page opens in a
        modal while this list stays mounted. Typing the URL directly in the
        address bar is NOT intercepted — you see the full page.
      </p>
      <ul>
        <li>
          <a href="/scope-demo/detail">
            → /scope-demo/detail (opens in a modal)
          </a>
        </li>
      </ul>
    </main>
  );
}
