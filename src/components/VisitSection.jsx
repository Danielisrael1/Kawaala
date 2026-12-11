import { useState } from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { churchInfo, weeklyGatherings, welcomeContent } from '../data/churchData';

export default function VisitSection() {
  const [activeTab, setActiveTab] = useState('visit');
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    gathering: 'Sunday Worship Services',
    notes: '',
  });

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setFormState({
      name: '',
      contact: '',
      gathering: 'Sunday Worship Services',
      notes: '',
    });
  }

  return (
    <section id="visit" className="section section--subtle">
      <div className="container visit-grid">
        <div>
          <span className="kicker">Join Our Family</span>
          <h2 className="section-heading" style={{ marginTop: 12 }}>
            {welcomeContent.heading}
          </h2>
          <div className="about-prose" style={{ marginTop: 16 }}>
            {welcomeContent.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="location-pill">
            <MapPin size={16} color="var(--accent-gold)" />
            <span>{churchInfo.name} · Kawaala</span>
          </div>

          <div className="gatherings-list" aria-label="Weekly gatherings">
            {weeklyGatherings.map((item) => (
              <div key={item.day} className="gathering-row">
                <div className="gathering-day">{item.day}</div>
                <div>
                  <h3 className="gathering-title">{item.title}</h3>
                  <p className="gathering-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="connect-card">
          <div className="tab-row" role="tablist" aria-label="Connection options">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'visit'}
              className={`tab-btn ${activeTab === 'visit' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('visit');
                setSubmitted(false);
              }}
            >
              Plan a Visit
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'prayer'}
              className={`tab-btn ${activeTab === 'prayer' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('prayer');
                setSubmitted(false);
              }}
            >
              Prayer Request
            </button>
          </div>

          {submitted ? (
            <div className="form-confirmation">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <CheckCircle2 size={22} color="var(--bg-navy)" />
                <span className="kicker">Received</span>
              </div>
              <h3>
                {activeTab === 'visit'
                  ? `We look forward to welcoming you, ${formState.name || 'friend'}.`
                  : 'Thank you for sharing your prayer request.'}
              </h3>
              <p>
                {activeTab === 'visit'
                  ? `Your visit note for ${formState.gathering} at ${churchInfo.name} has been prepared locally. We are glad to welcome individuals, families, and young people into our church family.`
                  : 'Jesus Christ is the foundation of our faith, and we value praying together as a church family. Please note this preview form stores details only in your browser.'}
              </p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                Send Another Note
              </button>
            </div>
          ) : (
            <form className="form-grid" onSubmit={handleSubmit}>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.65rem',
                    margin: '0 0 4px',
                  }}
                >
                  {activeTab === 'visit'
                    ? 'Let Us Know You Are Coming'
                    : 'Share a Prayer Request'}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                  {activeTab === 'visit'
                    ? 'Whether you are new to Christianity or looking for a church family in Kawaala, there is a place for you here.'
                    : 'Our church is committed to prayer, worship, and standing with one another in love and unity.'}
                </p>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="visitor-name">
                  Full Name
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  required
                  className="field-input"
                  placeholder="Your name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="visitor-contact">
                  Phone or Email
                </label>
                <input
                  id="visitor-contact"
                  type="text"
                  required
                  className="field-input"
                  placeholder="How we can reach you"
                  value={formState.contact}
                  onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                />
              </div>

              {activeTab === 'visit' && (
                <div className="field-group">
                  <label className="field-label" htmlFor="visitor-gathering">
                    Gathering You Plan to Attend
                  </label>
                  <select
                    id="visitor-gathering"
                    className="field-select"
                    value={formState.gathering}
                    onChange={(e) =>
                      setFormState({ ...formState, gathering: e.target.value })
                    }
                  >
                    {weeklyGatherings.map((g) => (
                      <option key={g.day} value={g.title}>
                        {g.day}: {g.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="field-group">
                <label className="field-label" htmlFor="visitor-notes">
                  {activeTab === 'visit'
                    ? 'Anything we can help you with? (Optional)'
                    : 'Your Prayer Request'}
                </label>
                <textarea
                  id="visitor-notes"
                  rows={4}
                  required={activeTab === 'prayer'}
                  className="field-textarea"
                  placeholder={
                    activeTab === 'visit'
                      ? 'Coming with family, questions about discipleship, etc.'
                      : 'Write how our pastoral team and church family can pray with you...'
                  }
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                {activeTab === 'visit' ? 'Confirm Visit Note' : 'Submit Prayer Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
