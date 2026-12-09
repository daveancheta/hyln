"use client"
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AuthStore } from "@/store/AuthStore";

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="provider-icon">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.62 5.91c4.45-4.11 7.14-10.16 7.14-17.56Z" transform="translate(0 -1)" />
      <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.2a23.9 23.9 0 0 0 0 21.58l7.98-6.2Z" transform="translate(0 1)" />
      <path fill="#34A853" d="M24 48c6.48 0 11.94-2.13 15.92-5.79l-7.62-5.91c-2.12 1.42-4.84 2.27-8.3 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.2C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  );
}

export default function LoginDraft() {
  const { isAuthenticating, googleSignIn, facebookSignIn } = AuthStore();
  return (
    <main className="login-page">
      <section className="login-panel">
        <Link className="login-back" href="/" aria-label="Back to HYLN home">
          <ArrowLeft size={16} /> <span>Back to home</span>
        </Link>

        <div className="login-form-wrap">
          <Link className="login-brand" href="/" aria-label="HYLN home">HYLN<span>®</span></Link>
          <p className="login-eyebrow">YOUR NEXT ADVENTURE STARTS HERE</p>
          <h1>Welcome<br />back.</h1>
          <p className="login-intro">Sign in to find your people and pick up where the trail left off.</p>

          <div className="provider-buttons">
            <button onClick={() => googleSignIn()} type="button" className="provider-button"><GoogleMark />Continue with Google</button>
            <button onClick={() => facebookSignIn()} type="button" className="provider-button"><span className="facebook-icon">f</span>Continue with Facebook</button>
          </div>

          <div className="login-divider"><span />or continue with email<span /></div>

          <form className="email-form" action="#">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
            <button type="submit" className="email-submit">Continue with email <ArrowRight size={16} /></button>
          </form>

          <p className="login-terms">By continuing, you agree to HYLN&apos;s <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
          <p className="login-signup">New to HYLN? <a href="#signup">Create an account</a></p>
        </div>
      </section>

      <aside className="login-visual">
        <Image
          className="login-cover"
          src="/Alpine Trekking Duo_ Black and White Gear.png"
          alt="Hikers exploring a mountain trail"
          fill
          priority
          sizes="(max-width: 800px) 100vw, 55vw"
        />
        <div className="login-cover-wash" />
        <div className="login-quote">
          <span className="quote-rule" />
          <p>Find your<br /><em>higher</em> ground.</p>
          <span className="quote-caption">The best stories begin beyond the familiar.</span>
        </div>
        <div className="login-visual-footer"><span>HYLN / OUT THERE</span><span>46°51&apos; N&nbsp;&nbsp; 9°32&apos; E</span></div>
      </aside>
    </main>
  );
}
