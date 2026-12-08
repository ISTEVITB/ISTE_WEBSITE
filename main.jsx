import ContactWithGlobe from './components/ui/contact-with-globe';
import aboutLogo from './sections/Hero_section/assets/iste-logo.optimized.webp';
import Representatives from './sections/Representatives/Representatives';
import TeamSection from './sections/Team/TeamSection';

import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import MemberCards from './components/ui/testimonial';
import PrincipalAward from './sections/Achievements/PrincipalAward';
import AwardFeature from './sections/Achievements/AwardFeature';
import AchievementEntrance from './sections/Achievements/AchievementEntrance';
import FacultySection from './sections/Faculty/FacultySection';
import EventsSection from './sections/Events_section/Events_section';
import HeroSection, { SiteHeader } from './sections/Hero_section/HeroSection';
import './sections/page-sections.css';

function ChapterPage() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll([
      '.achievement-entrance h2', '.award-feature__row > *', '.award-feature__intro', '.award-feature__ceremony',
      '.chapter-section > :not(.member-cards)', '.member-cards li', '.chapter-events__content',
    ].join(', '));
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.dataset.reveal = 'visible';
        observer.unobserve(target);
      }
    }, { threshold: 0.08 });
    for (const target of targets) {
      target.dataset.reveal = 'waiting';
      observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return (
  <>
    <SiteHeader />
    <HeroSection />
    <AchievementEntrance />
    <AwardFeature />
    <PrincipalAward />
    <section className="chapter-section" id="members" aria-label="Member profiles">
      <MemberCards />
    </section>
    <FacultySection />
    <EventsSection />
    <TeamSection />
    <Representatives />
    <section className="chapter-section" id="about" aria-labelledby="about-title">
      <div className="about-sketch">
        <div>
          <h2 id="about-title">About</h2>
          <p className="about-motto">ISTE VITB is a student-led technical community at Vishnu Institute of Technology, Bhimavaram. Students from across branches meet here to learn tech skills, build projects, and run events together.</p>
          <div className="about-frames">
            <article>
              <h3>Who We Are</h3>
              <p>We’re the campus chapter of the Indian Society for Technical Education (ISTE). Our members are students who want to put what they learn in class into practice.</p>
            </article>
            <article>
              <h3>What We Do</h3>
              <p>We run hands-on workshops, talks with experts, and team challenges. In our Git &amp; GitHub workshop, for example, students practised tracking changes to their code.</p>
            </article>
            <article>
              <h3>Signature Events</h3>
              <ul>
                <li><strong>VYUHA</strong> — Solve a business case and explain your strategy.</li>
                <li><strong>PRAYOGA</strong> — Test an idea and see how it works in practice.</li>
                <li><strong>ABHINAVA</strong> — Build a solution in a hackathon and show who would use it.</li>
              </ul>
            </article>
            <article>
              <h3>Why Join ISTE?</h3>
              <p>Try a new skill at a workshop, meet teammates outside your branch, or help organise an event. You can start small and take on more as you gain confidence.</p>
            </article>
          </div>
          <p className="about-tagline">Think Beyond. Create Beyond. Become More.</p>
        </div>
        <div className="about-emblem" onPointerMove={e => {
          if (e.pointerType === 'touch') return;
          const bounds = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--shine-x', ((e.clientX - bounds.left) / bounds.width * 100) + '%');
          e.currentTarget.style.setProperty('--shine-y', ((e.clientY - bounds.top) / bounds.height * 100) + '%');
        }}>
          <img src={aboutLogo} alt="Indian Society for Technical Education logo" />
        </div>
      </div>
      </section>
    <ContactWithGlobe />
  </>
  );
}

createRoot(document.getElementById('site-content')).render(<ChapterPage />);
