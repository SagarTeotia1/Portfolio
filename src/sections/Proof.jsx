import { Link } from 'react-router-dom';

const stories = [
  {
    to: '/case/wgs-dubai-2025',
    img: '/media/wgs-trophy.jpg',
    alt: 'Sagar holding the World Government Summit trophy in Dubai',
    title: 'Recognised on a world stage at 19',
    text: 'AccessWay, our AI navigation app for people with limited mobility, won Bronze in the Global Best M-Gov Award at the World Government Summit 2025, honoured by the Vice President of the UAE.',
  },
  {
    to: '/case/sih-national-winner',
    img: '/media/ndrf-training.jpg',
    alt: 'An official trying the Sangrakshan VR training system',
    title: 'Software a government deployed',
    text: 'Sangrakshan won Smart India Hackathon 2023 and a ₹24L government grant, then went to the National Disaster Response Force for disaster-response training.',
  },
];

const awards = [
  ['Hack4Purpose, IIT Delhi', '1st runner-up of 600+ teams', 'hack4purpose-iit'],
  ['Scale+91 Fintech Festival', 'Top 3 of 5,000+ teams', 'scale91-fintech'],
  ['SIH IDE Bootcamp', 'Top performing idea', 'sih-ide-bootcamp'],
  ['FishTank Pitchathon', 'Runner-up', 'fishtank-pitchathon'],
  ['Haryana Police Hackathon', 'Top 10', 'haryana-police-2024'],
  ['BITBOX 4.0', 'Best all-freshers team', 'bitbox-jiit'],
];

export default function Proof() {
  return (
    <section id="proof" className="block">
      <div className="wrap">
        <h2>Track record</h2>
        <p className="lead">₹35L+ in grants and awards, and 11+ national and international recognitions.</p>
        <div className="split">
          {stories.map((s) => (
            <Link className="story" to={s.to} key={s.to}>
              <img src={s.img} alt={s.alt} loading="lazy" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Link>
          ))}
        </div>
        <ul className="rows">
          {awards.map(([name, result, slug]) => (
            <li key={slug}><Link to={`/case/${slug}`}><span>{name}</span><span>{result}</span></Link></li>
          ))}
        </ul>

        <h3 id="more" className="subhead">Also built</h3>
        <ul className="rows">
          <li><Link to="/case/microkahani"><span>MicroKahani</span><span>Founding engineer, streaming app for a studio with 15M+ followers</span></Link></li>
          <li><a href="https://codespirit.in" target="_blank" rel="noreferrer"><span>CodeSpirit</span><span>Student tech community, 11K+ members</span></a></li>
          <li><a href="https://campusmart.store" target="_blank" rel="noreferrer"><span>CampusMart</span><span>Student marketplace, 2.5K+ users</span></a></li>
        </ul>
      </div>
    </section>
  );
}
