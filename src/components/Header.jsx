import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { churchInfo } from '../data/churchData';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Vision', href: '#vision-mission' },
  { label: 'Leadership', href: '#senior-pastor' },
  { label: 'Beliefs', href: '#beliefs' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label={churchInfo.name}>
          <span className="brand-emblem" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3V21M6 9H18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <span className="brand-name">{churchInfo.shortName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`btn nav-cta ${isScrolled ? 'btn--primary' : 'btn--gold'}`}
          >
            Plan a Visit
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#visit"
          className={`btn ${isScrolled ? 'btn--primary' : 'btn--gold'}`}
          onClick={() => setMenuOpen(false)}
        >
          Plan a Visit
        </a>
      </nav>
    </header>
  );
}
