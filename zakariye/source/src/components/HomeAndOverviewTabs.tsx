import type { AssignmentContent, TabId } from '../data/assignmentData';

interface HomeTabProps {
  content: AssignmentContent;
}

export function HomeTab({ content }: HomeTabProps) {
  const { home, uumLogoSrc, topicBackgroundSrc } = content;

  return (
    <section aria-label="Home">
      <div className="hero">
        <img
          className="hero-bg-photo"
          src={topicBackgroundSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
        />
        <div>
          <div className="home-logo-row">
            <img
              src={uumLogoSrc}
              alt="Universiti Utara Malaysia Official Logo"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="kicker">{home.kicker}</span>
          <h1>{home.heading}</h1>
          <p className="lead">{home.lead}</p>
        </div>

        <aside className="home-info-card">
          <span className="eyebrow">Assignment Details</span>
          <div className="home-info-list">
            {home.highlights.map((item) => (
              <div className="home-info-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

interface OverviewTabProps {
  content: AssignmentContent;
  onNavigateTab: (tab: TabId) => void;
}

export function OverviewTab({ content, onNavigateTab }: OverviewTabProps) {
  const { overview, framework, topicBackgroundSrc } = content;

  return (
    <section className="panel-with-bg" aria-label="Overview">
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
            <span className="kicker">{overview.kicker}</span>
            <h2>{overview.heading}</h2>
          </div>
          <p>{overview.intro}</p>
        </div>

        <div className="grid">
          {overview.cards.map((card) => (
            <article className="card overview-card" key={card.number}>
              <img
                className="overview-card-img"
                src={card.imageSrc}
                alt={card.imageAlt}
                referrerPolicy="no-referrer"
              />
              <div className="overview-card-body">
                <div className="number">{card.number}</div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="principles">
          {framework.principles.map((p) => (
            <div className="principle" key={p.number}>
              <b>{p.number}</b>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          ))}
        </div>

        <div className="callout callout-spaced">
          <strong>{framework.calloutStrong}</strong> {framework.calloutText}{' '}
          <button
            type="button"
            className="btn"
            style={{ marginLeft: 12, padding: '6px 12px', fontSize: 12 }}
            onClick={() => onNavigateTab('slides')}
          >
            Open 20-Min Presentation →
          </button>
        </div>
      </div>
    </section>
  );
}
