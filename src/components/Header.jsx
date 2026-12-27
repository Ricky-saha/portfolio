import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation } from 'react-router';
import { navLinks, site } from '../data/site';
import { useActiveSection } from '../lib/useActiveSection';
import { useTheme } from '../lib/useTheme';
import Label from './Label';
import SmartLink from './SmartLink';

const sectionIds = navLinks.flatMap(({ section }) => section ?? []);

const iconButton =
  'inline-flex size-11 items-center justify-center rounded-sm border border-line bg-raised text-ink transition-colors duration-150 hover:border-ink md:size-9';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();
  const { pathname } = useLocation();
  const activeSection = useActiveSection(sectionIds);

  const isCurrent = ({ to, section }) => {
    if (pathname === '/') return section === activeSection;
    if (pathname.startsWith('/work/')) return section === 'work';
    return to === pathname;
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <div className="flex shrink-0 items-center gap-4">
          <SmartLink to="/" onClick={() => setMenuOpen(false)} className="font-display text-title-lg text-ink">
            {site.name}
          </SmartLink>
          <span className="hidden items-center gap-1.5 rounded-sm border border-line bg-low px-2 py-1 lg:inline-flex">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <Label>
              {site.role} · {site.company}
            </Label>
          </span>
        </div>

        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <SmartLink
                    to={link.to}
                    aria-current={isCurrent(link) ? 'true' : undefined}
                    className="border-b border-transparent pb-1 text-label-lg text-muted transition-colors duration-150 hover:text-ink aria-[current]:border-primary aria-[current]:text-primary"
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={iconButton}
          >
            {isDark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`${iconButton} md:hidden`}
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-y border-line bg-low md:hidden"
      >
        <ul className="shell flex flex-col py-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <SmartLink
                to={link.to}
                onClick={() => setMenuOpen(false)}
                aria-current={isCurrent(link) ? 'true' : undefined}
                className="flex min-h-11 items-center text-title-md text-ink aria-[current]:text-primary"
              >
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
