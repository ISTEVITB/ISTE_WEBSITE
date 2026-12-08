import TiltedCard from './TiltedCard';
import plaque from './award-2025.optimized.webp';
import ceremony from './award-ceremony.optimized.webp';
import './AwardFeature.css';

export default function AwardFeature() {
  return (
    <article className="award-feature" aria-labelledby="award-name">
      <div className="award-feature__row">
        <TiltedCard imageSrc={plaque} altText="2025 ISTE Andhra Pradesh award plaque"
          captionText="Flip for award details" containerHeight="320px" containerWidth="min(320px, 100%)"
          imageWidth="242px" imageHeight="320px" rotateAmplitude={12} scaleOnHover={1.05}
          glare={0.5} glareColor="#ffffff" shadow={0.5}
          backContent={<p>ISTE Andhra Pradesh State Awards 2025<br /><br />Awarded to Vishnu Institute of Technology (Autonomous), Bhimavaram.</p>} />
        <div><p>ISTE Andhra Pradesh · State Awards 2025</p>
          <h3 id="award-name">Best Engineering College in Andhra Pradesh</h3>
          <p>The Indian Society for Technical Education, Andhra Pradesh Section, presented this award to Vishnu Institute of Technology (Autonomous), Bhimavaram.</p>
        </div>
      </div>
      <img className="award-feature__ceremony" src={ceremony} alt="Presentation of the 2025 award" loading="lazy" />
    </article>
  );
}
