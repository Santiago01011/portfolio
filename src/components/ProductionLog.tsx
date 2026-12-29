import React from 'react';
import type { PortfolioContent } from '../data/portfolio';
import { assetUrl } from '../data/site';

interface ProductionLogProps {
  content: PortfolioContent;
}

export const ProductionLog: React.FC<ProductionLogProps> = ({ content }) => {
  return (
    <section
      id="production-log"
      className="section-block"
      aria-labelledby="production-log-heading"
    >
      <div className="container">
        <h2 id="production-log-heading" className="section-heading">
          {content.sections.logTitle}
        </h2>

        <div className="log-table-wrap">
          <table className="log-table">
            <thead>
              <tr>
                <th scope="col">{content.sections.logHeaders.system}</th>
                <th scope="col">{content.sections.logHeaders.problem}</th>
                <th scope="col">{content.sections.logHeaders.result}</th>
              </tr>
            </thead>
            <tbody>
              {content.productionLog.map(row => (
                <tr key={row.id}>
                  <th scope="row" className="log-system">
                    {row.system}
                  </th>
                  <td className="log-problem">{row.problem}</td>
                  <td className="log-result">
                    <p>{row.result}</p>
                    {row.proofImage && (
                      <details className="log-proof-details">
                        <summary>{row.proofImage.toggleLabel}</summary>
                        <figure className="log-proof-figure">
                          <img
                            src={assetUrl(row.proofImage.src)}
                            alt={row.proofImage.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>{row.proofImage.caption}</figcaption>
                        </figure>
                      </details>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
