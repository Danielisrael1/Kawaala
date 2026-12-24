import { additionalLeaders, outreachCoordinator, seniorPastor } from '../data/churchData';

export default function SeniorPastor() {
  return (
    <section id="senior-pastor" className="section section--subtle">
      <div className="container">
        <div className="pastor-grid">
          <figure className="pastor-portrait-mat" style={{ margin: 0 }}>
            <div className="pastor-portrait-frame">
              <img
                src={seniorPastor.image}
                alt={`${seniorPastor.name}, ${seniorPastor.title} of Kawaala Gospel Center Church`}
              />
            </div>
            <figcaption className="pastor-portrait-caption">
              <strong>{seniorPastor.name}</strong>
              <span>{seniorPastor.title}</span>
            </figcaption>
          </figure>

          <div className="pastor-bio">
            <span className="kicker">Church Leadership</span>
            <h2 className="pastor-name">{seniorPastor.name}</h2>
            {seniorPastor.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            <div className="pastor-pillars" aria-label="Ministry focus areas">
              {seniorPastor.pillars.map((pillar) => (
                <span key={pillar} className="pillar-tag">
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="leader-spotlight-row">
          <article className="leader-card">
            <div className="leader-card-photo">
              <img
                src={outreachCoordinator.image}
                alt={`${outreachCoordinator.name}, ${outreachCoordinator.title} at Kawaala Gospel Center Church`}
              />
            </div>
            <div className="leader-card-body">
              <span className="leader-role-badge">{outreachCoordinator.title}</span>
              <h3 className="leader-card-name">{outreachCoordinator.name}</h3>
              <p className="leader-card-bio">{outreachCoordinator.bio}</p>
              <div className="pastor-pillars" aria-label="Outreach focus areas">
                {outreachCoordinator.focus.map((item) => (
                  <span key={item} className="pillar-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="additional-leadership">
          <h3 className="section-heading additional-leadership-heading">
            Youth &amp; Church Leadership
          </h3>
          <div className="additional-leaders-grid">
            {additionalLeaders.map(({ title, name, image }) => (
              <article key={`${title}-${name}`} className="leader-card">
                <div className="leader-card-photo">
                  <img
                    src={image}
                    alt={`${name}, ${title} at Kawaala Gospel Center Church`}
                    loading="lazy"
                  />
                </div>
                <div className="leader-card-body">
                  <span className="leader-role-badge">{title}</span>
                  <h4 className="leader-card-name">{name}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
