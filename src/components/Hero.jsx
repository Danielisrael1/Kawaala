import { ArrowRight } from 'lucide-react';
import { churchPhotos } from '../data/churchData';

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src={churchPhotos.heroWorship}
          alt=""
        />
        <div className="hero-bg-scrim" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-copy">
          <span className="kicker kicker--light">Kawaala Gospel Center Church</span>
          <h1 className="display-title hero-title">
            A Place of <em>Faith, Hope, Love</em> and Transformation.
          </h1>
          <p className="hero-lead">
            A Christ-centered, Bible-believing church family raising disciples and
            transforming lives through worship, prayer, and God&apos;s Word.
          </p>
          <div className="hero-actions">
            <a href="#visit" className="btn btn--gold">
              Plan Your Visit <ArrowRight size={16} />
            </a>
            <a href="#about" className="btn btn--ghost-light">
              Discover Our Church
            </a>
          </div>
        </div>

        <div className="hero-glass-bar" aria-label="Church highlights">
          <div className="hero-bar-item">
            <span className="hero-bar-label">Senior Pastor</span>
            <span className="hero-bar-value">Bishop Kyembabe Stephen</span>
          </div>
          <div className="hero-bar-item">
            <span className="hero-bar-label">Weekly Gatherings</span>
            <span className="hero-bar-value">Sunday Worship &amp; Midweek Prayer</span>
          </div>
          <div className="hero-bar-item">
            <span className="hero-bar-label">Community</span>
            <span className="hero-bar-value">Kawaala · Christ-Centered Family</span>
          </div>
        </div>
      </div>
    </section>
  );
}
