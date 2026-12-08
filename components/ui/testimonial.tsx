import coordinatorPortrait from './iste-coordinator.optimized.webp';
import vicePrincipalPortrait from './vice-principal.optimized.webp';
import convenorPortrait from './convenor.optimized.webp';
import './testimonial.css';

const profiles = [
  { name: 'Dr. M Venu', initials: 'MV', portrait: convenorPortrait, role: 'Convenor', position: 'Principal' },
  { name: 'Prof. M. Srilakshmi', initials: 'MS', portrait: vicePrincipalPortrait, role: 'Co-Convenor', position: 'Vice Principal' },
  { name: 'Dr. M. Ratnababu', initials: 'RB', portrait: coordinatorPortrait, role: 'ISTE Coordinator', position: 'Professor' },
];

export default function MemberCards() {
  return (
    <ul className="member-cards faculty-profiles">
      {profiles.map(({ name, initials, portrait, role, position }) => (
        <li key={name}>
          <div className="profile-image" aria-hidden="true">
            {portrait ? <img src={portrait} alt="" loading="lazy" /> : <span>{initials}</span>}
          </div>
          <div className="profile-caption">
            <p>{role}</p>
            <h2>{name}</h2>
            {position && <small>{position}</small>}
          </div>
        </li>
      ))}
    </ul>
  );
}
