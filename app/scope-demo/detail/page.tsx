export default function Detail() {
  return (
    <article>
      <h2>Detail page</h2>
      <p>
        This is <code>/scope-demo/detail</code>. If you arrived here by{" "}
        <b>clicking a link</b> on /scope-demo, the <code>(.)/@modal</code>{" "}
        interceptor caught it and you&apos;re seeing this inside a modal.
      </p>
      <p>
        If you typed the URL directly, no interception happens — you&apos;re
        seeing the plain full page.
      </p>
    </article>
  );
}
