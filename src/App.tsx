import { useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { CaseStudyRow } from './components/CaseStudyRow';
import { ProductionLog } from './components/ProductionLog';
import { OwnershipAndBackground } from './components/OwnershipAndBackground';
import { GithubIcon } from './components/Icons';
import { PORTFOLIO_CONTENT } from './data/portfolio';
import { EMAIL, GITHUB_URL, assetUrl } from './data/site';
import { useThemeScheme } from './hooks/useThemeScheme';
import { useLocale } from './hooks/useLocale';
import { useScrollHeaderFallback } from './hooks/useScrollHeaderFallback';

export function App() {
  const { resolvedTheme, toggleTheme } = useThemeScheme();
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const initialTitle = PORTFOLIO_CONTENT.en.metaTitle;
  const { locale, setLocale } = useLocale(initialTitle);
  const content = PORTFOLIO_CONTENT[locale];

  // Keep document title synchronized with selected language.
  if (typeof document !== 'undefined' && document.title !== content.metaTitle) {
    document.title = content.metaTitle;
  }

  useScrollHeaderFallback();

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setToastMessage(`${content.actions.copiedToast} (${EMAIL})`);
      window.setTimeout(() => setCopied(false), 2400);
      window.setTimeout(() => setToastMessage(null), 2800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [content.actions.copiedToast]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {content.skipToContent}
      </a>

      <Navbar
        content={content}
        locale={locale}
        onChangeLocale={setLocale}
        theme={resolvedTheme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <section id="top" className="hero-section" aria-labelledby="hero-heading">
          <div className="container">
            <h1 id="hero-heading" className="hero-headline">
              {content.hero.headline}
            </h1>
            <p className="hero-subhead">{content.hero.subhead}</p>

            <div className="hero-actions">
              <a className="btn-primary" href="#work">
                <span>{content.actions.readCases}</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>{copied ? content.actions.copied : content.actions.copyEmail}</span>
              </button>

              <a
                className="btn-secondary"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={15} />
                <span>{content.actions.github}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                className="text-link mono-text"
                href={assetUrl('llms.txt')}
                target="_blank"
                rel="noopener noreferrer"
              >
                /{content.actions.llmsDossier}
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="section-block" aria-labelledby="work-heading">
          <div className="container">
            <h2 id="work-heading" className="section-heading">
              {content.sections.workTitle}
            </h2>

            <div className="case-list">
              {content.cases.map(item => (
                <CaseStudyRow
                  key={item.id}
                  item={item}
                  locale={locale}
                  actions={content.actions}
                />
              ))}
            </div>
          </div>
        </section>

        <ProductionLog content={content} />

        <OwnershipAndBackground
          content={content}
          copied={copied}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

export default App;
