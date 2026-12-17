import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
  navTheme: 'dark' | 'light';
  activeSection: string;
  drawerOpen: boolean;
  onToggleDrawer: (open: boolean) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'works', label: 'Works' },
  { id: 'experience', label: 'Experience' },
  { id: 'gallery', label: 'Gallery' }
];

const DRAWER_ITEMS = [
  { num: '01', href: '#hero', label: 'Home' },
  { num: '02', href: '#about', label: 'About Me' },
  { num: '03', href: '#expertise', label: 'Expertise' },
  { num: '04', href: '#works', label: 'Selected Works' },
  { num: '05', href: '#experience', label: 'Experience' },
  { num: '06', href: '#gallery', label: 'Creative Gallery' },
  { num: '07', href: '#contact', label: 'Contact' }
];

export default function Header({
  isScrolled,
  navTheme,
  activeSection,
  drawerOpen,
  onToggleDrawer
}: HeaderProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) onToggleDrawer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, onToggleDrawer]);

  return (
    <>
      <header
        id="site-header"
        className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}
        data-nav-theme={navTheme}
      >
        <div className="nav-inner">
          <a href="#hero" className="brand-mark" aria-label="Ardhiva Dwi Putra Narendra — Home">
            <span className="brand-mono">
              ARVI<span className="brand-dot">.</span>
            </span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-sub">Portfolio</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn-pill-lime magnetic" data-magnetic>
              <span>Let&rsquo;s Talk</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => onToggleDrawer(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-drawer"
        className={`nav-drawer ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="nav-drawer-inner">
          <div className="drawer-top">
            <span className="eyebrow text-lime">Ardhiva Narendra · Portfolio</span>
            <button
              type="button"
              className="drawer-close"
              aria-label="Close menu"
              onClick={() => onToggleDrawer(false)}
            >
              <X size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <nav className="drawer-links" aria-label="Mobile navigation">
            {DRAWER_ITEMS.map((item) => (
              <a
                key={item.num}
                href={item.href}
                className="drawer-link"
                onClick={() => onToggleDrawer(false)}
              >
                <span>{item.num}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="drawer-footer">
            <span className="eyebrow text-muted-light">Malang, East Java · Indonesia</span>
            <a
              href="https://github.com/Smart-Laundry-Wep-App"
              target="_blank"
              rel="noopener noreferrer"
              className="drawer-meta-link"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
