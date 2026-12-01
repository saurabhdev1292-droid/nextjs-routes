export default function Account() {
  return (
    <main>
      <h1>My Account</h1>
      <p>
        This page is in the real <code>account</code> folder (no parentheses),
        so it matches the URL <code>/account</code>.
      </p>
      <ul>
        <li>
          <a href="/account/settings">Account settings</a>
        </li>
        <li>
          <a href="/">← home</a>
        </li>
      </ul>
    </main>
  );
}
