import { useState, useRef, useEffect, type CSSProperties } from 'react';

type Frame = { name: string; video?: string; logo?: string; banner?: string; accent?: string; about?: string; tagline?: string; highlights?: string[]; photos?: { src: string; alt: string }[] };

function EventVideo({ src, active }: { src: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);
  return <video ref={ref} src={src} loop muted playsInline preload="metadata" aria-hidden="true" />;
}

export function DynamicFrameLayout({ frames }: { frames: Frame[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<number | null>(null);
  const [event, setEvent] = useState<Frame | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (event) dialog.current?.showModal();
  }, [event]);
  const trackSizes = (selected: number | null, count = 3) =>
    Array.from({ length: count }, (_, i) => i === selected ? 'minmax(0, 2fr)' : 'minmax(0, 1fr)').join(' ');

  return (
    <><div className="event-gallery" onPointerLeave={() => setActive(null)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}
      style={{
        gridTemplateRows: trackSizes(active === null ? null : Math.floor(active / 3), Math.ceil(frames.length / 3)),
        gridTemplateColumns: trackSizes(active === null ? null : active % 3),
      }}>
      {frames.map((frame, i) => (
        <button type="button" className="event-tile" key={frame.name}
          data-revealed={active === i || revealed === i ? '' : undefined}
          data-artwork={frame.banner || frame.logo ? '' : undefined}
          aria-label={frame.name}
          style={{ '--event-color': frame.accent || '#193d86' } as CSSProperties}
          onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}
          onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
          aria-haspopup="dialog"
          onClick={() => {
            if (revealed === i) setEvent(frame);
            else { setRevealed(i); setActive(i); }
          }}>
          {(frame.banner || frame.logo) ? <img className="event-tile-logo" src={frame.banner || frame.logo} alt="" /> : frame.video && <EventVideo src={frame.video} active={!event && active === i} />}
          <span>{frame.name}</span>
        </button>
      ))}
    </div>
    <dialog ref={dialog} className="event-detail" aria-labelledby="event-detail-title"
      onClose={() => setEvent(null)}>
      {event && <>
        <header style={{ backgroundColor: event.accent || '#193d86',
          backgroundImage: event.banner ? `linear-gradient(transparent, #080b12), url("${event.banner}")` : undefined }}>
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>Close</button>
          <h2 id="event-detail-title">{event.name}</h2>
        </header>
        <article style={{ background: `linear-gradient(155deg, color-mix(in srgb, ${event.accent || '#193d86'} 38%, #080b12), #080b12 80%)` }}>
          {event.tagline && <p><em>{event.tagline}</em></p>}
          <h3>About the event</h3>
          {(event.about || 'Event details coming soon.').split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {event.highlights && <section>
            <h3>Highlights</h3>
            <ul>{event.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          </section>}
          <h3>Photos</h3>
          {event.photos?.length ? event.photos.map(photo =>
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
          ) : <p>Event photos coming soon.</p>}
        </article>
      </>}
    </dialog></>
  );
}
