import { useState } from 'react';
import { axis, tracks } from '../data/site';

const pct = (m) => `${((m - axis.start) / (axis.end - axis.start)) * 100}%`;
const clips = tracks.flatMap((t) => t.clips.map((c) => ({ ...c, color: t.color })));

export default function Timeline() {
  const [id, setId] = useState('broll');
  const active = clips.find((c) => c.id === id);

  return (
    <div className="wrap timeline">
      <h2>Four years on one timeline</h2>
      <div className="tl">
        <div className="tl-ruler" aria-hidden="true">
          {axis.years.map((y, i) => <span key={y} style={{ left: pct(i * 12) }}>{y}</span>)}
        </div>
        {tracks.map((track) => (
          <div className="tl-track" key={track.name}>
            <span className="tl-name">{track.name}</span>
            <div className="tl-lane">
              {track.clips.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="clip"
                  aria-pressed={c.id === id}
                  style={{
                    ...(c.to === axis.end ? { right: 0 } : { left: pct(c.from) }),
                    width: `calc(${pct(c.to - c.from)} - 2px)`,
                    '--clip': track.color,
                  }}
                  onClick={() => setId(c.id)}
                >
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="tl-head" aria-hidden="true">
          <i style={{ left: pct(active.from) }} />
        </div>
      </div>
      <p className="tl-detail" aria-live="polite" style={{ '--clip': active.color }}>
        <strong>{active.label}</strong> <em>{active.when}</em>
        <span>{active.text}</span>
        <a href={active.href}>See more</a>
      </p>
    </div>
  );
}
