import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import type { CaseStudyItem, Locale, PortfolioContent } from '../data/portfolio';
import { assetUrl } from '../data/site';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface CaseStudyRowProps {
  item: CaseStudyItem;
  locale: Locale;
  actions: PortfolioContent['actions'];
}

export const CaseStudyRow: React.FC<CaseStudyRowProps> = ({ item, locale, actions }) => {
  const [activeTabId, setActiveTabId] = useState(() => item.tabs[0].id);
  const [motionEnabled, setMotionEnabled] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeTab = item.tabs.find(tab => tab.id === activeTabId) ?? item.tabs[0];
  const isVideo = activeTab.kind === 'video';
  const isGif = activeTab.kind === 'gif';
  const hasMotionControl = isVideo || isGif;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideo) return;
    if (motionEnabled) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [motionEnabled, isVideo, activeTab.id]);

  return (
    <article id={item.id} className="case-row">
      <div className="case-copy">
        <div className="case-heading">
          <h3>{item.title}</h3>
          <p className="case-context">{item.context}</p>
        </div>

        <p className="case-body">{item.problem}</p>
        <p className="case-outcome">{item.outcome}</p>

        <details className="case-details">
          <summary>{actions.architectureNotes}</summary>
          <div className="case-details-body">
            <p>{item.architecture}</p>
            <ul className="case-decisions">
              {item.decisions.map(decision => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
            {item.repoUrl && (
              <a
                className="inline-link"
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.repoLabel ?? item.repoUrl}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </details>
      </div>

      <div className="case-proof">
        <div className="proof-toolbar">
          <div className="proof-tabs" role="group" aria-label={`${item.title} views`}>
            {item.tabs.map(tab => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`proof-tab ${selected ? 'is-active' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {hasMotionControl && (
            <button
              type="button"
              className="motion-btn"
              onClick={() => setMotionEnabled(prev => !prev)}
              aria-label={
                motionEnabled
                  ? `${actions.pauseMotion} ${activeTab.label}`
                  : `${actions.playMotion} ${activeTab.label}`
              }
            >
              {motionEnabled ? (
                <Pause size={12} aria-hidden="true" />
              ) : (
                <Play size={12} aria-hidden="true" />
              )}
              <span>{motionEnabled ? actions.pauseMotion : actions.playMotion}</span>
            </button>
          )}
        </div>

        <figure className="proof-figure">
          {activeTab.kind === 'diagram' ? (
            <div className="proof-diagram-box">
              <ArchitectureDiagram diagramId={activeTab.diagramId} locale={locale} />
            </div>
          ) : activeTab.kind === 'video' ? (
            <div className="proof-media-box">
              <video
                key={activeTab.id}
                ref={videoRef}
                src={assetUrl(activeTab.src)}
                poster={activeTab.posterSrc ? assetUrl(activeTab.posterSrc) : undefined}
                autoPlay={motionEnabled}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={activeTab.alt}
              />
            </div>
          ) : (
            <div className={`proof-media-box ${activeTab.contain ? 'is-contain' : ''}`}>
              <img
                src={
                  activeTab.kind === 'gif' && !motionEnabled && activeTab.posterSrc
                    ? assetUrl(activeTab.posterSrc)
                    : assetUrl(activeTab.src)
                }
                alt={activeTab.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <figcaption className="proof-caption">{activeTab.caption}</figcaption>
        </figure>
      </div>
    </article>
  );
};
