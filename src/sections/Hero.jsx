import { brollStats, links } from '../data/site';
import Timeline from './Timeline';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1>I’m building Broll AI. Raw footage in, finished cut out.</h1>
          <p className="lead">
            I’m Sagar Teotia, 21, founder of Broll Technologies. Creators and production
            houses in India, the US, France and Spain found us on their own.
          </p>
          <div className="actions">
            <a className="btn" href="#contact">Talk to me about investing</a>
            <a className="btn btn-quiet" href={links.broll} target="_blank" rel="noreferrer">Visit trybroll.com</a>
          </div>
        </div>
        <figure className="monitor">
          <video controls preload="none" playsInline poster="/media/broll-poster.webp">
            <source src={links.brollFilm} type="video/mp4" />
          </video>
          <figcaption>Broll AI in 80 seconds</figcaption>
        </figure>
      </div>

      <dl className="wrap stats">
        {brollStats.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <Timeline />
    </section>
  );
}
