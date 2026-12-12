import { doshCountries, links } from '../data/site';

export default function Doshhmukti() {
  return (
    <section id="doshhmukti" className="block block-alt">
      <div className="wrap">
        <h2>I’ve also taken a store from zero to 57,000 users</h2>
        <p className="lead">
          I built Doshhmukti, an online store for spiritual and wellness products:
          storefront, admin panel, payments, shipping and an AI shopping advisor.
        </p>
        <div className="split split-wide">
          <a className="shot" href={links.dosh} target="_blank" rel="noreferrer">
            <img src="/media/doshhmukti.jpg" alt="Doshhmukti storefront home page" width="1440" height="900" loading="lazy" />
          </a>
          <table>
            <caption>Active users by country, first 3 months</caption>
            <tbody>
              {doshCountries.map(([country, users]) => (
                <tr key={country}><th scope="row">{country}</th><td>{users}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
