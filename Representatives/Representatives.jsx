import { useEffect, useRef, useState } from 'react';
import './Representatives.css';

import roster from './roster.json';
const portraits = import.meta.glob('./portraits/*.optimized.webp', { eager: true, query: '?url', import: 'default' });
export const representatives = roster.map(member => ({ ...member, photo: portraits[`./portraits/${member.id}.optimized.webp`] || null }));

function Portrait({ member }) {
  return member.photo ? <img src={member.photo} alt={member.name} loading="lazy" decoding="async" /> :
    <svg viewBox="0 0 200 240" aria-hidden="true"><circle cx="100" cy="78" r="35"/><path d="M35 220v-48a65 65 0 0 1 130 0v48z"/></svg>;
}

export default function Representatives() {
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const dialog = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [selected]);
  const close = () => { setSelected(null); opener.current?.focus(); };
  return <section id="representatives" className="representatives" aria-labelledby="representatives-title">
    <header><h2 id="representatives-title">Representatives</h2>
      <button className="rep-control" onClick={() => setPaused(!paused)}>{paused ? 'Resume animation' : 'Pause animation'}</button></header>
    <div className={`rep-gallery ${paused || selected ? 'is-paused' : ''}`}>
      <div className="rep-plane">{Array.from({length: 4}, (_, row) => {
        const group = representatives.filter((_, index) => index % 4 === row);
        return <div className="rep-track" key={row} style={{'--duration': `${36 + row * 4}s`}}>
          {[0,1,2].map(copy => <div className="rep-group" key={copy} aria-hidden={copy > 0 ? true : undefined}>
            {group.map(member => <button key={member.id} className="rep-tile" tabIndex={copy ? -1 : 0}
              aria-label={`View ${member.name}`} onClick={event => { opener.current = event.currentTarget; setSelected(member); }}>
              <Portrait member={member}/><span>{member.name}</span>
            </button>)}
          </div>)}
        </div>;
      })}</div>
    </div>
    {selected && <dialog className="rep-dialog" ref={dialog} aria-labelledby="rep-profile-name"
      onCancel={event => {event.preventDefault(); close();}} onClick={event => {if(event.target === event.currentTarget) close();}}>
      <article><button className="rep-close" autoFocus onClick={close} aria-label="Close profile">×</button>
        <div className="rep-portrait"><Portrait member={selected}/></div>
        <h3 id="rep-profile-name">{selected.name}</h3>
        <dl><div><dt>Post</dt><dd>{selected.post}</dd></div><div><dt>Branch</dt><dd>{selected.branch}</dd></div><div><dt>Roll number</dt><dd>{selected.rollNumber}</dd></div></dl>
      </article>
    </dialog>}
  </section>;
}
