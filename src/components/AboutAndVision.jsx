import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  aboutParagraphs,
  churchPhotos,
  missionPoints,
  visionStatement,
} from '../data/churchData';

export default function AboutAndVision() {
  const [showFullStory, setShowFullStory] = useState(false);
  const visibleParagraphs = showFullStory
    ? aboutParagraphs
    : aboutParagraphs.slice(0, 2);

  return (
    <>
      <section id="about" className="section">
        <div className="container about-layout">
          <div>
            <span className="kicker">About Us</span>
            <h2 className="section-heading" style={{ marginTop: 12 }}>
              About Kawaala Gospel Center Church
            </h2>
            <div className="about-prose">
              {visibleParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {aboutParagraphs.length > 2 && (
              <button
                type="button"
                className="text-toggle-btn"
                style={{ marginTop: 14 }}
                aria-expanded={showFullStory}
                onClick={() => setShowFullStory((prev) => !prev)}
              >
                {showFullStory ? (
                  <>
                    Show less <ChevronUp size={16} />
                  </>
                ) : (
                  <>
                    Read our full story <ChevronDown size={16} />
                  </>
                )}
              </button>
            )}
          </div>

          <figure className="framed-photo" style={{ margin: 0 }}>
            <img
              src={churchPhotos.sanctuaryFellowship}
              alt="Families and children gathered together in Sunday worship at Kawaala Gospel Center Church"
            />
            <figcaption>
              Building strong Christian families and a welcoming church home for all generations.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="vision-mission" className="section section--subtle">
        <div className="container vm-grid">
          <div className="vision-card">
            <span className="kicker">Our Vision</span>
            <blockquote className="vision-statement">
              &ldquo;{visionStatement}&rdquo;
            </blockquote>
            <div className="vision-photo">
              <img
                src={churchPhotos.communityGathering}
                alt="Believers studying Scripture and praying together at Kawaala Gospel Center Church"
              />
            </div>
          </div>

          <div>
            <span className="kicker">Our Mission</span>
            <h2 className="section-heading" style={{ marginTop: 12 }}>
              Called to Preach, Disciple, Nurture and Serve
            </h2>
            <ol className="mission-list">
              {missionPoints.map((point, index) => (
                <li key={index} className="mission-item">
                  <span className="mission-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="mission-text">{point}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
