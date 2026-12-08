import ceremony from './principal-award-2026.optimized.webp';
import './AwardFeature.css';

export default function PrincipalAward() {
  return (
    <article className="award-feature" aria-labelledby="principal-award-name">
      <header className="award-feature__intro">
        <p>ISTE Andhra Pradesh Section Awards 2026</p>
        <h3 id="principal-award-name">Best Engineering College Principal Award</h3>
        <p>Dr. M. Venu, Principal of Vishnu Institute of Technology, Bhimavaram, received the Best Engineering College Principal Award at the 2026 ISTE Andhra Pradesh Section Awards.</p>
      </header>
      <img className="award-feature__ceremony" src={ceremony} loading="lazy"
        alt="Award presentation on stage, with a framed certificate held at the center of the group." />
    </article>
  );
}
