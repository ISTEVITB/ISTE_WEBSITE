import { useState } from 'react';
import './AchievementEntrance.css';

const layers = [
  { count: 700, size: 1, seconds: 150 },
  { count: 200, size: 2, seconds: 100 },
  { count: 100, size: 3, seconds: 75 },
];

function makeField() {
  return layers.map(({ count }) => Array.from({ length: count }, () => {
    const x = Math.floor(Math.random() * 2000);
    const y = Math.floor(Math.random() * 2000);
    return x + 'px ' + y + 'px currentColor';
  }).join(', '));
}

export default function AchievementEntrance() {
  const [shadows] = useState(makeField);
  return (
    <section className="achievement-entrance" id="achievements" aria-labelledby="achievements-title">
      <div className="cosmic-field" aria-hidden="true">
        {layers.map(({ size, seconds }, index) => (
          <div key={size} className="cosmic-tile" style={{
            '--star-size': size + 'px',
            '--drift-time': seconds + 's',
            '--stars': shadows[index],
          }} />
        ))}
        <div className="cosmic-horizon" />
      </div>
      <h2 id="achievements-title">Achievements</h2>
    </section>
  );
}
