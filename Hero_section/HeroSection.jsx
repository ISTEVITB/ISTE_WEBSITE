import SonarGrid from './SonarGrid';
import GooeyNav from './GooeyNav';
import seal from './assets/iste-logo.optimized.webp';
import './HeroSection.css';

const items = [
  { label: 'Home', href: '#home' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Representatives', href: '#representatives' },
  { label: 'About', href: '#about' },
];

export function SiteHeader() {
  return (
    <header className="hero-header">
      <a className="hero-seal" href="#home" aria-label="ISTE home">
        <img src={seal} alt="" width="70" height="70" />
      </a>
      <GooeyNav items={items} initialActiveIndex={0} theme="dark" color="#C6D3FF" activeTextColor="#0B2B66"
        style={{
          "--gn-frame": "linear-gradient(155deg, rgb(198 211 255 / 17%), rgb(75 109 199 / 9%))",
          "--gn-frame-edge": "rgb(198 211 255 / 28%)",
          "--gn-muted": "var(--blue-6)",
          "--gn-ink": "var(--blue-7)",
        }} size="md"
        frame particleCount={15} spread={56} animationTime={600} timeVariance={300}
        gooeyness={0.5} wobble={0.5} hoverEffect
        onChange={(index, item) => console.log(index, item.label)} />
    </header>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="chapter-hero" aria-labelledby="chapter-name">
      <SonarGrid className="hero-sonar" color="#8CA0E5" aria-hidden="true" />

      <div className="hero-type">
        <div className="hero-word" aria-hidden="true">ISTE</div>
        <h1 id="chapter-name">ISTE Student Chapter</h1>
        <p>Vishnu Institute of Technology, Bhimavaram</p>
      </div>
      <a className="hero-events-link" href="#events">Explore Events</a>
    </section>
  );
}
