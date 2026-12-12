import { links } from '../data/site';

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="brand" href="#top">Sagar Teotia</a>
        <nav aria-label="Sections">
          <a href="#broll">Broll AI</a>
          <a href="#doshhmukti">Doshhmukti</a>
          <a href="#proof">Track record</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
        <a className="btn btn-small" href="#contact">Talk to me</a>
      </div>
    </header>
  );
}
