import { useState } from 'react';
import { beliefs } from '../data/churchData';

const beliefGroups = [
  { id: 'foundations', label: 'God & Scripture (I–III)', range: [0, 3] },
  { id: 'salvation', label: 'Salvation & Spirit (IV–VI)', range: [3, 6] },
  { id: 'church', label: 'Church & Hope (VII–IX)', range: [6, 9] },
  { id: 'all', label: 'View All (9)', range: [0, 9] },
];

export default function WhatWeBelieve() {
  const [activeGroup, setActiveGroup] = useState('foundations');

  const currentGroup =
    beliefGroups.find((g) => g.id === activeGroup) || beliefGroups[0];
  const visibleBeliefs = beliefs.slice(currentGroup.range[0], currentGroup.range[1]);

  return (
    <section id="beliefs" className="section section--navy">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="kicker kicker--light">What We Believe</span>
            <h2
              className="section-heading"
              style={{ marginTop: 12, color: 'var(--ink-light)' }}
            >
              Our Statement of Christian Faith
            </h2>
          </div>
          <p className="section-header-desc" style={{ color: 'var(--ink-light-muted)' }}>
            Grounded in the authority of Holy Scripture, we hold fast to the historic
            truths of the Gospel of Jesus Christ.
          </p>
        </div>

        <div className="belief-tabs" role="tablist" aria-label="Belief pillars">
          {beliefGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.id}
              className={`belief-tab-btn ${activeGroup === group.id ? 'is-active' : ''}`}
              onClick={() => setActiveGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="beliefs-grid">
          {visibleBeliefs.map((item) => (
            <article key={item.numeral} className="belief-card">
              <span className="belief-numeral">{item.numeral}.</span>
              <p className="belief-text">{item.statement}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
