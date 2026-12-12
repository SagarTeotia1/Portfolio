import { links } from '../data/site';

const does = [
  ['Finds the moments', 'Watches every take and searches footage by meaning.'],
  ['Cuts the first edit', 'Builds the timeline from a plain-language prompt, including multicam.'],
  ['Finishes it', 'Adds B-roll, captions and colour grade.'],
  ['Fits the studio', 'Exports to Premiere Pro, DaVinci Resolve and Final Cut Pro.'],
];

export default function Broll() {
  return (
    <section id="broll" className="block">
      <div className="wrap">
        <h2>Editing is the slowest part of making video</h2>
        <p className="lead">
          A first cut typically takes an editor about 8 hours. Broll AI gets there in about
          12 minutes, then hands the timeline back to the tools studios already use.
        </p>

        <ol className="pipeline">
          {does.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>

        <div className="split">
          <div>
            <h3>Why it’s worth a look now</h3>
            <ul className="ticks">
              <li>2,000+ creators and 20+ production houses in 6 months</li>
              <li>All of it organic and inbound</li>
              <li>Users in India, the US, France, Spain and beyond</li>
              <li>Backed by Google for Startups</li>
            </ul>
          </div>
          <div>
            <h3>Already shipping</h3>
            <ul className="ticks">
              <li>Desktop apps for Windows and Mac</li>
              <li>DaVinci Resolve plugin</li>
              <li>Chat editing in the browser</li>
            </ul>
            <a className="btn btn-quiet" href={links.broll} target="_blank" rel="noreferrer">Try the product</a>
          </div>
        </div>
      </div>
    </section>
  );
}
