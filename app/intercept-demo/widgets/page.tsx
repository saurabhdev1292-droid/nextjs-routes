export default function Widgets() {
  return (
    <article>
      <h2>Widgets</h2>
      <p>
        This is the <b>widgets</b> page. If you landed here via a link from{" "}
        <code>/intercept-demo</code>, it's actually being rendered inside the{" "}
        <code>@modal</code> slot — the URL still says /intercept-demo/widgets,
        but the demo page is still visible behind the modal.
      </p>
      <p>
        Try typing the URL <code>/intercept-demo/widgets</code> directly in the
        address bar: there's no link navigation to intercept, so you see the
        plain full page (no modal).
      </p>
    </article>
  );
}
