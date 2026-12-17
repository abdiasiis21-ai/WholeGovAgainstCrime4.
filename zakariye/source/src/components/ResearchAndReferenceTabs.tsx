import { useState } from 'react';
import type { AssignmentContent } from '../data/assignmentData';

interface AgenciesTabProps {
  content: AssignmentContent;
}

export function AgenciesTab({ content }: AgenciesTabProps) {
  const [subView, setSubView] = useState<'mandates' | 'challenges'>('mandates');
  const { agencies, challenges } = content;

  return (
    <section aria-label="Malaysian Agencies and Challenges">
      <div className="section-head">
        <div>
          <span className="kicker">
            {subView === 'mandates' ? agencies.kicker : challenges.kicker}
          </span>
          <h2>
            {subView === 'mandates' ? agencies.heading : challenges.heading}
          </h2>
        </div>
        <p>{subView === 'mandates' ? agencies.intro : challenges.intro}</p>
      </div>

      <div className="subtab-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subView === 'mandates'}
          className={`subtab-btn${subView === 'mandates' ? ' active' : ''}`}
          onClick={() => setSubView('mandates')}
        >
          8 Agencies, NCC &amp; NFCC
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subView === 'challenges'}
          className={`subtab-btn${subView === 'challenges' ? ' active' : ''}`}
          onClick={() => setSubView('challenges')}
        >
          Implementation Challenges (6)
        </button>
      </div>

      {subView === 'mandates' ? (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Agency</th>
                  <th>Statutory mandate</th>
                  <th>Indirect tax relevance</th>
                  <th>Information / expertise</th>
                  <th>Collaborative role &amp; legal limits</th>
                </tr>
              </thead>
              <tbody>
                {agencies.rows.map((row) => (
                  <tr key={row.agency}>
                    <td>{row.agency}</td>
                    <td>{row.statutoryMandate}</td>
                    <td>{row.indirectTaxRelevance}</td>
                    <td>{row.informationExpertise}</td>
                    <td>{row.collaborativeRoleLimits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="split split-spaced">
            {agencies.coordinationCards.map((card) => (
              <article className="card" key={card.title}>
                <span className="eyebrow">{card.eyebrow}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="grid">
          {challenges.cards.map((card) => (
            <article className="card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function CasesTab({ content }: { content: AssignmentContent }) {
  const { cases } = content;
  return (
    <section aria-label="Comparative Case Studies">
      <div className="section-head">
        <div>
          <span className="kicker">{cases.kicker}</span>
          <h2>{cases.heading}</h2>
        </div>
        <p>{cases.intro}</p>
      </div>
      <div className="split">
        {cases.studies.map((study) => (
          <article className="card" key={study.title}>
            <img
              className="case-img"
              src={study.imageSrc}
              alt={study.imageAlt}
              referrerPolicy="no-referrer"
            />
            <span className="eyebrow">{study.eyebrow}</span>
            <h3>{study.title}</h3>
            {study.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            <p className="small">{study.footnote}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FiveGatesTab({ content }: { content: AssignmentContent }) {
  const [subView, setSubView] = useState<'architecture' | 'recommendations'>(
    'architecture',
  );
  const { model, recommendations } = content;

  return (
    <section aria-label="Five Gates Model and Recommendations">
      <div className="section-head">
        <div>
          <span className="kicker">
            {subView === 'architecture'
              ? model.kicker
              : recommendations.kicker}
          </span>
          <h2>
            {subView === 'architecture'
              ? model.heading
              : recommendations.heading}
          </h2>
        </div>
        <p>
          {subView === 'architecture' ? model.intro : recommendations.intro}
        </p>
      </div>

      <div className="subtab-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subView === 'architecture'}
          className={`subtab-btn${subView === 'architecture' ? ' active' : ''}`}
          onClick={() => setSubView('architecture')}
        >
          Five Gates Architecture
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subView === 'recommendations'}
          className={`subtab-btn${subView === 'recommendations' ? ' active' : ''}`}
          onClick={() => setSubView('recommendations')}
        >
          Recommendations &amp; Conclusion
        </button>
      </div>

      {subView === 'architecture' ? (
        <>
          <div className="gates">
            {model.gates.map((gate) => (
              <div className="gate" key={gate.label}>
                <span className="n">{gate.label}</span>
                <strong>{gate.title}</strong>
                <small>{gate.subtitle}</small>
              </div>
            ))}
          </div>
          <div className="callout">
            <strong>{model.calloutStrong}</strong> {model.calloutText}
          </div>
          <div className="table-wrap table-spaced">
            <table>
              <thead>
                <tr>
                  <th>Gate</th>
                  <th>Lead &amp; support agencies</th>
                  <th>OECD principles</th>
                  <th>Legal gateways &amp; safeguards</th>
                  <th>Resources &amp; KPIs</th>
                </tr>
              </thead>
              <tbody>
                {model.tableRows.map((row) => (
                  <tr key={row.gate}>
                    <td>{row.gate}</td>
                    <td>{row.agencies}</td>
                    <td>{row.oecdPrinciples}</td>
                    <td>{row.gatewaysSafeguards}</td>
                    <td>{row.resourcesKpis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small" style={{ marginTop: 12 }}>
            {model.rolloutNote}
          </p>
        </>
      ) : (
        <div className="card">
          <p style={{ marginTop: 0 }}>
            <strong>{recommendations.leadIn}</strong>
          </p>
          {recommendations.items.map((item, idx) => (
            <p key={idx}>{item}</p>
          ))}
          {recommendations.conclusionParagraphs.map((p, idx) => (
            <p key={`conc-${idx}`}>{p}</p>
          ))}
        </div>
      )}
    </section>
  );
}

export function ReferencesTab({ content }: { content: AssignmentContent }) {
  const { references } = content;
  return (
    <section aria-label="References">
      <div className="section-head">
        <div>
          <span className="kicker">{references.kicker}</span>
          <h2>{references.heading}</h2>
        </div>
        <p>{references.intro}</p>
      </div>
      <div className="card">
        <ol className="refs">
          {references.items.map((item, idx) => (
            <li key={idx}>
              <a
                className="ref-link"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.citation}
              </a>
              <span className="ref-badge">{item.sourceType} ↗</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function DownloadsTab({
  content,
  onOpenSlides,
}: {
  content: AssignmentContent;
  onOpenSlides?: () => void;
}) {
  const { downloads, topicBackgroundSrc } = content;
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusById, setStatusById] = useState<Record<string, string>>({});

  const handleDirectSave = async (
    doc: AssignmentContent['downloads']['items'][number],
  ) => {
    setBusyId(doc.id);
    setStatusById((prev) => ({ ...prev, [doc.id]: 'Preparing file...' }));
    try {
      const response = await fetch(doc.href, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      const blob = new Blob([buffer], { type: doc.mimeType });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = doc.fileName;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
      setStatusById((prev) => ({
        ...prev,
        [doc.id]:
          'Download started. If preview iframe blocks downloads, click "Copy Link" and paste into a browser tab.',
      }));
    } catch {
      setStatusById((prev) => ({
        ...prev,
        [doc.id]:
          'Could not trigger automatic download. Use "Copy Link" and paste in a browser tab.',
      }));
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyLink = async (
    doc: AssignmentContent['downloads']['items'][number],
  ) => {
    const fullUrl = new URL(doc.href, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(fullUrl);
      setStatusById((prev) => ({
        ...prev,
        [doc.id]: `Direct download link copied: ${fullUrl}`,
      }));
    } catch {
      setStatusById((prev) => ({
        ...prev,
        [doc.id]: `Direct link: ${fullUrl}`,
      }));
    }
  };

  return (
    <section className="panel-with-bg" aria-label="Downloads">
      <img
        className="panel-bg-img"
        src={topicBackgroundSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="panel-content">
        <div className="section-head">
          <div>
            <span className="kicker">{downloads.kicker}</span>
            <h2>{downloads.heading}</h2>
          </div>
          <p>{downloads.intro}</p>
        </div>

        <div className="split">
          {downloads.items.slice(0, 2).map((doc) => {
            const isPdf = doc.fileName.toLowerCase().endsWith('.pdf');
            return (
              <article className="card" key={doc.id}>
                <span className="eyebrow">{doc.formatLabel}</span>
                <h3>{doc.title}</h3>
                <p>{doc.description}</p>
                <p className="small">File: {doc.fileName}</p>
                <div className="hero-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn"
                    disabled={busyId === doc.id}
                    onClick={() => void handleDirectSave(doc)}
                  >
                    {busyId === doc.id
                      ? 'Downloading...'
                      : `Download ${isPdf ? 'PDF' : 'PowerPoint (.PPTX)'} ↓`}
                  </button>
                  <a
                    className="btn btn-gold"
                    href={isPdf ? `${doc.href}?download=1` : doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {isPdf ? 'Download in New Tab ↗' : 'Open / Download PPTX ↗'}
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => void handleCopyLink(doc)}
                  >
                    Copy Link
                  </button>
                  {isPdf ? (
                    <a
                      className="btn btn-outline"
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View PDF ↗
                    </a>
                  ) : (
                    onOpenSlides && (
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={onOpenSlides}
                      >
                        Full-Wide Slides →
                      </button>
                    )
                  )}
                </div>
                {statusById[doc.id] && (
                  <p
                    className="small"
                    style={{ marginTop: 10, wordBreak: 'break-all' }}
                  >
                    {statusById[doc.id]}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {downloads.items[2] && (
          <article className="card" style={{ marginTop: 16 }}>
            <span className="eyebrow">{downloads.items[2].formatLabel}</span>
            <h3>{downloads.items[2].title}</h3>
            <p>{downloads.items[2].description}</p>
            <p className="small">File: {downloads.items[2].fileName}</p>
            <div className="hero-actions" style={{ marginTop: 14 }}>
              <button
                type="button"
                className="btn"
                disabled={busyId === downloads.items[2].id}
                onClick={() => void handleDirectSave(downloads.items[2])}
              >
                {busyId === downloads.items[2].id
                  ? 'Preparing ZIP...'
                  : 'Download Complete Website ZIP ↓'}
              </button>
              <a
                className="btn btn-gold"
                href={downloads.items[2].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open / Download ZIP ↗
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => void handleCopyLink(downloads.items[2])}
              >
                Copy Link
              </button>
            </div>
            {statusById[downloads.items[2].id] && (
              <p
                className="small"
                style={{ marginTop: 10, wordBreak: 'break-all' }}
              >
                {statusById[downloads.items[2].id]}
              </p>
            )}
          </article>
        )}
      </div>
    </section>
  );
}
