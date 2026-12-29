import React from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { PortfolioContent } from '../data/portfolio';
import { EMAIL, GITHUB_URL, LOCATION, assetUrl } from '../data/site';
import { GithubIcon } from './Icons';

interface OwnershipAndBackgroundProps {
  content: PortfolioContent;
  copied: boolean;
  onCopyEmail: () => void;
}

export const OwnershipAndBackground: React.FC<OwnershipAndBackgroundProps> = ({
  content,
  copied,
  onCopyEmail,
}) => {
  return (
    <>
      <section id="approach" className="section-block" aria-labelledby="approach-heading">
        <div className="container">
          <h2 id="approach-heading" className="section-heading">
            {content.sections.approachTitle}
          </h2>

          <div className="ownership-grid">
            {content.ownership.map(pillar => (
              <div key={pillar.title} className="ownership-item">
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-block" aria-labelledby="background-heading">
        <div className="container closing-grid">
          <div className="background-col">
            <h2 id="background-heading" className="section-heading section-heading--sm">
              {content.sections.backgroundTitle}
            </h2>
            <dl className="background-list">
              {content.background.map(entry => (
                <div key={entry.label} className="background-entry">
                  <dt>{entry.label}</dt>
                  <dd>{entry.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="contact-col">
            <h2 className="section-heading section-heading--sm">
              {content.sections.contactTitle}
            </h2>
            <p className="contact-lead">{content.sections.contactLead}</p>

            <div className="contact-actions">
              <a className="btn-primary" href={`mailto:${EMAIL}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{content.actions.emailMe}</span>
              </a>

              <button type="button" className="btn-secondary" onClick={onCopyEmail}>
                {copied ? (
                  <Check size={15} aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
                <span>{copied ? content.actions.copied : content.actions.copyEmail}</span>
              </button>
            </div>

            <div className="contact-meta">
              <span className="mono-text">{EMAIL}</span>
              <span>{LOCATION}</span>
              <div className="contact-links">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={14} />
                  <span>{content.actions.github}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a href={assetUrl('llms.txt')} target="_blank" rel="noopener noreferrer">
                  <span className="mono-text">/{content.actions.llmsDossier}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <span>Santiago Zapata</span>
          <a href="#top">{content.actions.backToTop}</a>
        </div>
      </footer>
    </>
  );
};
