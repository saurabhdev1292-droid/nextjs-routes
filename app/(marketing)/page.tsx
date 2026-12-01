export default function MarketingHome() {
  return (
    <main>
      <h1>Marketing Home</h1>
      <p>
        This page lives in the <code>(marketing)</code> route group.
        The parentheses are NOT part of the URL — it&apos;s still just <code>/</code>.
      </p>
      <ul>
        <li>
          <a href="/products">Go to products</a>
        </li>
        <li>
          <a href="/account">Go to account (different parallel group)</a>
        </li>
        <li>
          <a href="/dashboard">Go to dashboard (@left + @right parallel slots)</a>
        </li>
      </ul>
    </main>
  );
}
