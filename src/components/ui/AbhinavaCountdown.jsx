import { useEffect, useState } from 'react';
import VaporCountdown from './countdown-vapor-digits';
import './AbhinavaCountdown.css';

const opens = Date.parse('2026-12-12T16:30:00+05:30');
const closes = Date.parse('2026-12-19T16:30:00+05:30');

export default function AbhinavaCountdown() {
  const [now, setNow] = useState(Date.now);
  const target = now < opens ? opens : now < closes ? closes : null;
  useEffect(() => {
    if (target === null) return;
    const update = () => setNow(Date.now());
    const timer = setTimeout(update, Math.max(0, target - Date.now()));
    document.addEventListener('visibilitychange', update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [target]);
  return (
    <div className="abhinava-clock" aria-label="ABHINAVA online quiz countdown">
      <strong role="status">{target === opens ? 'Online quiz opens in' : target === closes ? 'Online quiz closes in' : 'Online quiz closed'}</strong>
      {target && <VaporCountdown key={target} targetDate={target} />}
      <small>12–19 December 2026 · 4:30 PM IST on both dates</small>
    </div>
  );
}
