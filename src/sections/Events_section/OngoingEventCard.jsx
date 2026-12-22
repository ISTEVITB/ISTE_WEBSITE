import { useEffect, useRef, useState } from 'react';
import AbhinavaCountdown from '../../components/ui/AbhinavaCountdown';
import './OngoingEventCard.css';

export default function OngoingEventCard({ event }) {
  const image = event.banner || event.logo;
  const [accent, setAccent] = useState('#486bc5');
  const card = useRef(null);

  useEffect(() => {
    setAccent(event.accent || '#486bc5');
    if (!image || event.accent) return;
    let cancelled = false;
    const picture = new Image();
    picture.crossOrigin = 'anonymous';
    picture.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 32;
        const context = canvas.getContext('2d');
        context.drawImage(picture, 0, 0, 32, 32);
        const pixels = context.getImageData(0, 0, 32, 32).data;
        const buckets = new Map();
        for (let i = 0; i < pixels.length; i += 4) {
          const [r, g, b, a] = pixels.slice(i, i + 4);
          const high = Math.max(r, g, b), low = Math.min(r, g, b);
          if (a < 128 || high < 35 || low > 225 || high - low < 25) continue;
          const key = [r, g, b].map(channel => Math.round(channel / 32) * 32).join(',');
          buckets.set(key, (buckets.get(key) || 0) + 1);
        }
        const dominant = [...buckets].sort((a, b) => b[1] - a[1])[0];
        if (!cancelled && dominant) setAccent('rgb(' + dominant[0] + ')');
      } catch {
        // Cross-origin artwork can still supply the blurred background.
      }
    };
    picture.src = image;
    return () => { cancelled = true; };
  }, [image, event.accent]);

  function moveLight(e) {
    if (e.pointerType === 'touch') return;
    const bounds = e.currentTarget.getBoundingClientRect();
    card.current.style.setProperty('--light-x', e.clientX - bounds.left + 'px');
    card.current.style.setProperty('--light-y', e.clientY - bounds.top + 'px');
  }

  return (
    <details className="ongoing-event" open style={{ '--event-accent': accent }}>
      <summary>{event.logo && <img className="ongoing-event__logo" src={event.logo} alt="" />}{event.name}<span aria-hidden="true">⌄</span></summary>
      <article className="ongoing-event__card" ref={card} onPointerMove={moveLight}>
        {image && <img className="ongoing-event__blur" src={image} alt="" aria-hidden="true" />}
        <div className="ongoing-event__light" aria-hidden="true" />
        <div className="ongoing-event__body">
          <div className="ongoing-event__poster">
            {image ? <img src={image} alt={event.name + ' event artwork'} /> :
              <div><small>ISTE Student Chapter</small><h4>{event.name}</h4><p>Event artwork coming soon</p></div>}
          </div>
          <div className="ongoing-event__about">
            <h4>{event.name}</h4>
            {event.tagline && <p><em>{event.tagline}</em></p>}
            <h5>About the event</h5>
            <p>{event.about || 'Event details coming soon.'}</p>
            {event.name === 'ABHINAVA 2K26' && <AbhinavaCountdown />}
          </div>
        </div>
        <footer className="ongoing-event__actions">
          {event.registrationClosed && <p className="ongoing-event__pending" role="status">Registrations closed</p>}
          {!event.registrationClosed && (event.registrationUrl ? <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">Register Now</a> : <button disabled title="Registration link coming soon">Register Now</button>)}
        </footer>
        {!event.registrationUrl && !event.registrationClosed && <p className="ongoing-event__pending">Registration link coming soon.</p>}
      </article>
    </details>
  );
}
