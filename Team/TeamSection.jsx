import { useState } from 'react';
import OptionWheel from './OptionWheel';
import './TeamSection.css';

import { members } from './team-members';
const roles = members.map(member => member.role);

export default function TeamSection() {
  const [selected, setSelected] = useState(2);
  const member = members[selected];
  return (
    <section id="team" className="chapter-team" aria-labelledby="team-title">
      <h2 id="team-title">Team</h2>
      <div className="team-wheel-layout">
        <div className="team-wheel-picker">
          <OptionWheel items={roles} defaultSelected={2}
            textColor="#a6a6a6" activeColor="#ffffff" side="left"
            fontSize={3} spacing={1.4} curve={1} tilt={6} blur={2}
            fade={0.25} smoothing={200} inset={80} loop={false}
            draggable soundUrl="/sounds/click-soft.mp3" soundVolume={0.5}
            onChange={index => setSelected(index)} />
          <p>Drag, scroll, or use arrow keys to explore.</p>
        </div>
        <article className="team-wheel-profile" aria-live="polite">
          <div className="team-wheel-portrait">{member.photo ? <img src={member.photo} alt={member.name + " — " + member.role} /> : <span>Portrait coming soon</span>}</div>
          <h3>{member.name}</h3>
          <p>{member.role}</p>
          <p>{member.branch} &middot; {member.registration}</p>
        </article>
      </div>
    </section>
  );
}
