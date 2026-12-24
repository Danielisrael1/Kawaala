import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryItems } from '../data/churchData';

const categories = [
  'All',
  'Worship',
  'Fellowship',
  'The Word',
  'Ministry',
  'Leadership',
  'Children',
  'Women',
];
const INITIAL_ALL_COUNT = 6;

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => {
          if (activeCategory === 'Ministry') {
            return item.category === 'Ministry' || item.category === 'Service';
          }
          if (activeCategory === 'Fellowship') {
            return (
              item.category === 'Fellowship' ||
              item.category === 'Community' ||
              item.category === 'Discipleship'
            );
          }
          return (
            item.category === activeCategory ||
            item.tags?.includes(activeCategory)
          );
        });

  const canExpandAll =
    activeCategory === 'All' && filteredItems.length > INITIAL_ALL_COUNT;
  const visibleItems =
    canExpandAll && !showAllPhotos
      ? filteredItems.slice(0, INITIAL_ALL_COUNT)
      : filteredItems;

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % visibleItems.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const activePhoto = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="kicker">Church Life</span>
            <h2 className="section-heading" style={{ marginTop: 12 }}>
              Moments in Worship, Teaching &amp; Fellowship
            </h2>
          </div>

          <div className="gallery-filter-bar" role="group" aria-label="Filter gallery photos">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAllPhotos(false);
                  setSelectedIndex(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View photo: ${item.caption}`}
            >
              <div className="gallery-thumb">
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ objectPosition: item.objectPosition }}
                />
              </div>
              <div className="gallery-meta">
                <span className="gallery-caption">{item.caption}</span>
                <span className="gallery-cat">
                  {item.tags?.includes(activeCategory) ? activeCategory : item.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {canExpandAll && (
          <div className="gallery-expand-wrap">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => setShowAllPhotos((prev) => !prev)}
            >
              {showAllPhotos
                ? 'Show Fewer Photos'
                : `View All ${filteredItems.length} Photos`}
            </button>
          </div>
        )}
      </div>

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-box">
              <img src={activePhoto.src} alt={activePhoto.alt} />
            </div>
            <div className="lightbox-footer">
              <div>
                <div className="gallery-cat">
                  {activePhoto.tags?.includes(activeCategory)
                    ? activeCategory
                    : activePhoto.category}
                </div>
                <div className="gallery-caption">{activePhoto.caption}</div>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous photo"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next photo"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % visibleItems.length)
                  }
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close photo viewer"
                  onClick={() => setSelectedIndex(null)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
