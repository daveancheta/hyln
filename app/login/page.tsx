import Link from "next/link";

export default function LoginDraft() {
  return (
    <main className="login-draft">
      <Link className="login-back" href="/">← Back to HYLN</Link>
      <section className="login-draft-card">
        <p className="login-kicker">HYLN / MEMBER ACCESS</p>
        <h1>Login page<br /><em>coming soon.</em></h1>
        <p className="login-note">This is a draft page. The HYLN login experience will be designed here.</p>
      </section>
    </main>
  );
}
