import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ResolvedTheme } from '../hooks/useThemeScheme';
import type { Locale, PortfolioContent } from '../data/portfolio';

interface NavbarProps {
  content: PortfolioContent;
  locale: Locale;
  onChangeLocale: (next: Locale) => void;
  theme: ResolvedTheme;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  content,
  locale,
  onChangeLocale,
  theme,
  onToggleTheme,
}) => {
  const themeLabel =
    theme === 'dark' ? content.actions.switchToLight : content.actions.switchToDark;

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a className="brand-link" href="#top">
          <span className="brand-name">Santiago Zapata</span>
          <span className="brand-role">{content.role}</span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#work">{content.nav.work}</a>
          <a href="#production-log">{content.nav.log}</a>
          <a href="#approach">{content.nav.approach}</a>
          <a href="#contact">{content.nav.contact}</a>
        </nav>

        <div className="header-controls">
          <div className="locale-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={locale === 'en' ? 'is-active' : ''}
              aria-pressed={locale === 'en'}
              onClick={() => onChangeLocale('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={locale === 'es' ? 'is-active' : ''}
              aria-pressed={locale === 'es'}
              onClick={() => onChangeLocale('es')}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
