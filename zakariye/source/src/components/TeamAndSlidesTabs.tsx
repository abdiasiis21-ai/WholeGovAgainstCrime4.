import { useEffect, useState } from 'react';
import type { AssignmentContent } from '../data/assignmentData';
import { clampSlideIndex } from '../utils/contentIntegrity';

interface TeamTabProps {
  content: AssignmentContent;
  onJumpToPresenterSlides: (slideIndex: number) => void;
}

export function TeamTab({ content, onJumpToPresenterSlides }: TeamTabProps) {
  const { team, teamBackgroundSrc } = content;

  return (
    <section className="panel-with-bg" aria-label="Lecturer and Presenting Team">
      <img
        className="panel-bg-img"
        src={teamBackgroundSrc}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
      />
      <div className="panel-content">
        <div className="section-head">
          <div>
            <span className="kicker">{team.kicker}</span>
            <h2>{team.heading}</h2>
          </div>
          <p>{team.intro}</p>
        </div>

        <div className="lecturer-featured">
          <img
            src={team.lecturer.imageSrc}
            alt={team.lecturer.imageAlt}
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="eyebrow">{team.lecturer.eyebrow}</span>
            <h3>{team.lecturer.name}</h3>
            <p>{team.lecturer.course}</p>
          </div>
        </div>

        <div className="members">
          {team.members.map((member) => (
            <button
              type="button"
              className="member-btn"
              key={member.name}
              onClick={() => onJumpToPresenterSlides(member.startSlideIndex)}
            >
              <img
                src={member.imageSrc}
                alt={member.imageAlt}
                referrerPolicy="no-referrer"
              />
              <div className="member-btn-body">
                <span className="eyebrow">{member.role}</span>
                <h3>{member.name}</h3>
                <p>{member.contribution}</p>
                <span className="slide-jump-tag">
                  Slides ({member.timeSlot.split(' ')[0]}) →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SlidesTabProps {
  content: AssignmentContent;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

export function SlidesTab({
  content,
  activeSlideIndex,
  onSelectSlide,
}: SlidesTabProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { slides, team, presentationDuration } = content;
  const safeIdx = clampSlideIndex(activeSlideIndex, slides.length);
  const currentSlide = slides[safeIdx];
  const currentPresenter =
    team.members.find((m) => m.order === currentSlide.presenterOrder) ??
    team.members[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        onSelectSlide(clampSlideIndex(safeIdx + 1, slides.length));
      } else if (event.key === 'ArrowLeft') {
        onSelectSlide(clampSlideIndex(safeIdx - 1, slides.length));
      } else if (event.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeIdx, slides.length, onSelectSlide, isFullscreen]);

  const toggleFullscreen = () => {
    const next = !isFullscreen;
    setIsFullscreen(next);
    if (next) {
      if (document.documentElement.requestFullscreen) {
        void document.documentElement.requestFullscreen().catch(() => {});
      }
    } else if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <section
      className={`slides-fullwide-section${isFullscreen ? ' slides-fullscreen-overlay' : ''}`}
      aria-label="20-Minute Presentation Slides"
    >
      <div className="slides-header-bar">
        <div>
          <span className="kicker">
            Ordered Group Presentation · {presentationDuration}
          </span>
          <h2>Presentation Slides (1–12)</h2>
        </div>

        <div className="slides-header-actions">
          <button
            type="button"
            className="btn btn-gold"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? 'Exit Fullscreen ✕' : 'Fullscreen Mode ⛶'}
          </button>
        </div>
      </div>

      <div className="presenter-tabs" role="tablist" aria-label="Presenters">
        {team.members.map((member) => {
          const isCurrent = currentSlide.presenterOrder === member.order;
          return (
            <button
              type="button"
              key={member.name}
              role="tab"
              aria-selected={isCurrent}
              className={`presenter-tab${isCurrent ? ' active' : ''}`}
              onClick={() => onSelectSlide(member.startSlideIndex)}
            >
              <small>
                {member.role} · {member.timeSlot}
              </small>
              <strong>{member.name}</strong>
            </button>
          );
        })}
      </div>

      <article className="slide-stage slide-stage-fullwide">
        <div className="slide-stage-body">
          <div className="slide-meta-row">
            <span className="pill">
              Slide {currentSlide.slideNumber} of {slides.length}
            </span>
            <span className="pill">Time: {currentSlide.timeWindow}</span>
            <span className="pill">{currentSlide.presenterRole}</span>
          </div>
          <h2>{currentSlide.title}</h2>
          <ul className="slide-bullets">
            {currentSlide.bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
          <div className="callout">
            <strong>Key takeaway:</strong> {currentSlide.keyTakeaway}
          </div>
          <div className="slide-speaker-chip">
            <img
              src={currentPresenter.imageSrc}
              alt={currentPresenter.imageAlt}
              referrerPolicy="no-referrer"
            />
            <div>
              <strong style={{ color: 'var(--navy)', fontSize: 13.5 }}>
                {currentSlide.presenterName}
              </strong>
              <div className="small">{currentPresenter.contribution}</div>
            </div>
          </div>
        </div>

        <div className="slide-visual">
          <img
            src={currentSlide.imageSrc}
            alt={currentSlide.imageAlt}
            referrerPolicy="no-referrer"
          />
          <p className="small" style={{ marginTop: 10, textAlign: 'center' }}>
            {currentSlide.imageAlt}
          </p>
        </div>
      </article>

      <div className="slide-controls">
        <button
          type="button"
          className="btn btn-outline"
          disabled={safeIdx === 0}
          onClick={() => onSelectSlide(clampSlideIndex(safeIdx - 1, slides.length))}
        >
          ← Previous Slide
        </button>

        <div className="slide-dots" aria-label="Slide selector">
          {slides.map((s, idx) => (
            <button
              type="button"
              key={s.slideNumber}
              aria-label={`Slide ${s.slideNumber}: ${s.title}`}
              className={`slide-dot${idx === safeIdx ? ' active' : ''}`}
              onClick={() => onSelectSlide(idx)}
            >
              {s.slideNumber}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn"
          disabled={safeIdx === slides.length - 1}
          onClick={() => onSelectSlide(clampSlideIndex(safeIdx + 1, slides.length))}
        >
          Next Slide →
        </button>
      </div>
    </section>
  );
}
