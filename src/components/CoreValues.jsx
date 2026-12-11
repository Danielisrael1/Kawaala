import { churchPhotos, coreValues } from '../data/churchData';

export default function CoreValues() {
  const firstValue = coreValues[0];
  const remainingValues = coreValues.slice(1);

  return (
    <section id="core-values" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="kicker">Our Core Values</span>
            <h2 className="section-heading" style={{ marginTop: 12 }}>
              Seven Pillars That Shape Our Walk Together
            </h2>
          </div>
          <p className="section-header-desc">
            Every gathering, ministry, and act of service at Kawaala Gospel Center Church
            flows from our shared commitment to Christ and His Word.
          </p>
        </div>

        <div className="values-grid">
          <article className="value-cell value-cell--feature">
            <img
              src={churchPhotos.worshipTeam}
              alt="Worship team leading praise at Kawaala Gospel Center Church"
              className="value-feature-img"
            />
            <div className="value-feature-copy">
              <span className="value-num">VALUE {firstValue.number}</span>
              <h3 className="value-title">{firstValue.title}</h3>
              <p className="value-desc">{firstValue.description}</p>
            </div>
          </article>

          {remainingValues.map((value) => (
            <article key={value.number} className="value-cell">
              <span className="value-num">VALUE {value.number}</span>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-desc">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
