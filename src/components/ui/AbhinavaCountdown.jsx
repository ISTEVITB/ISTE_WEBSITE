import { useEffect, useState } from 'react';
import './AbhinavaCountdown.css';

const opens = Date.parse('2026-12-12T16:30:00+05:30');
const closes = Date.parse('2026-12-19T16:30:00+05:30');
const labels = ['Days', 'Hours', 'Minutes', 'Seconds'];

export default function AbhinavaCountdown() {
  const [now, setNow] = useState(Date.now);
  const upcoming = now < opens;
  const openingMinute = !upcoming && now < opens + 60_000;
  const closed = now >= closes;
  useEffect(() => {
    if (closed) return;
    const update = () => setNow(Date.now());
    const timer = setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [closed]);

  const seconds = Math.max(0, Math.ceil(((upcoming ? opens : closes) - now) / 1000));
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  let heading = 'Registrations closes in:';
  if (upcoming) heading = 'Registrations opens in:';
  else if (openingMinute) heading = 'Registrations are open';
  else if (closed) heading = 'Registrations closed';

  return (
    <div className="abhinava-clock">
      <strong role="status">{heading}</strong>
      {!closed && !openingMinute && (
        <div className="abhinava-clock__units" role="timer" aria-live="off">
          {labels.map((label, i) => (
            <div className="abhinava-clock__unit" key={label}>
              <span>{String(values[i]).padStart(2, '0')}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
      )}
      <div className="abhinava-clock__date">{upcoming ? 'Opens 12' : closed ? 'Closed 19' : 'Closes 19'} December 2026 · 4:30 PM IST</div>
    </div>
  );
}
