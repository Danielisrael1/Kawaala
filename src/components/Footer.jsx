import { churchContacts, churchInfo } from '../data/churchData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img className="footer-logo" src="/church-logo.jpeg" alt="" aria-hidden="true" />
              <h2 className="footer-title">{churchInfo.name}</h2>
            </div>
            <p className="footer-tagline">{churchInfo.closingTagline}</p>
            <p className="footer-subtitle">{churchInfo.subtitle}</p>

            <h3 className="footer-col-heading">Contact</h3>
            <ul className="footer-links">
              {churchContacts.phoneNumbers.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone}`}>{phone}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${churchContacts.email}`}>{churchContacts.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-heading">Explore</h3>
            <ul className="footer-links">
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#vision-mission">Vision &amp; Mission</a>
              </li>
              <li>
                <a href="#core-values">Core Values</a>
              </li>
              <li>
                <a href="#senior-pastor">Church Leadership</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-heading">Faith &amp; Fellowship</h3>
            <ul className="footer-links">
              <li>
                <a href="#beliefs">What We Believe</a>
              </li>
              <li>
                <a href="#gallery">Church Life Gallery</a>
              </li>
              <li>
                <a href="#visit">You Are Welcome</a>
              </li>
              <li>
                <a href="#visit">Plan a Visit</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{churchInfo.name} · Kawaala</span>
          <span>Under the spiritual leadership of Bishop Kyebambe Stephen</span>
        </div>
      </div>
    </footer>
  );
}
