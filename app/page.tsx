import Image from "next/image";
import { ArrowDownRight, ArrowRight, Menu } from "lucide-react";

const links = ["Discover", "Routes", "Stories"];

export default function Home() {
  return (
    <main className="landing">
      <Image
        className="hero-image"
        src="/Alpine Trekking Duo_ Black and White Gear.png"
        alt="Two hikers making their way through the high alpine mountains"
        fill
        priority
        sizes="100vw"
      />
      <div className="image-wash" aria-hidden="true" />

      <header className="topbar">
        <a className="brand-lockup" href="#home" aria-label="HYLN home">
          <span className="wordmark">HYLN.</span>
        </a>
        <nav aria-label="Main navigation">
          {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
        </nav>
        <a className="menu-link" href="#menu"><span>Menu</span><Menu size={18} strokeWidth={1.6} /></a>
      </header>

      <section className="hero-content" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />The mountains are calling</div>
          <h1>Find your<br /><em>higher</em> ground.</h1>
          <a className="explore-link" href="#discover"><span className="round-arrow"><ArrowRight size={17} /></span>Explore the wild</a>
        </div>

        <div className="hero-aside">
          <p>Made for the miles that matter.<br />Find your people. Follow the feeling.</p>
          <a href="#discover" className="scroll-cue"><span>Scroll to explore</span><ArrowDownRight size={17} /></a>
        </div>
      </section>

      <footer className="bottom-bar">
        <span className="coordinates">46°51&apos; N&nbsp;&nbsp; 9°32&apos; E</span>
        <span className="edition">Go farther. Come back different.</span>
        <a href="#discover">Discover HYLN <ArrowRight size={14} /></a>
      </footer>
    </main>
  );
}
