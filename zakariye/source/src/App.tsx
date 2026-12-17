import { useState } from 'react';
import { ASSIGNMENT_CONTENT, type TabId } from './data/assignmentData';
import { HeaderNav } from './components/HeaderNav';
import { HomeTab, OverviewTab } from './components/HomeAndOverviewTabs';
import { TeamTab, SlidesTab } from './components/TeamAndSlidesTabs';
import {
  AgenciesTab,
  CasesTab,
  FiveGatesTab,
  ReferencesTab,
  DownloadsTab,
} from './components/ResearchAndReferenceTabs';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleJumpToPresenterSlides = (slideIndex: number) => {
    setActiveSlideIndex(slideIndex);
    setActiveTab('slides');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const { footer } = ASSIGNMENT_CONTENT;

  return (
    <>
      <HeaderNav
        university={ASSIGNMENT_CONTENT.university}
        facultySubtitle={ASSIGNMENT_CONTENT.facultySubtitle}
        uumCrestSrc={ASSIGNMENT_CONTENT.uumCrestSrc}
        navItems={ASSIGNMENT_CONTENT.navItems}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        fullWide={activeTab === 'slides'}
      />

      <main className={activeTab === 'slides' ? 'main-fullwide' : undefined}>
        {activeTab === 'home' && <HomeTab content={ASSIGNMENT_CONTENT} />}

        {activeTab === 'overview' && (
          <OverviewTab
            content={ASSIGNMENT_CONTENT}
            onNavigateTab={handleSelectTab}
          />
        )}

        {activeTab === 'team' && (
          <TeamTab
            content={ASSIGNMENT_CONTENT}
            onJumpToPresenterSlides={handleJumpToPresenterSlides}
          />
        )}

        {activeTab === 'slides' && (
          <SlidesTab
            content={ASSIGNMENT_CONTENT}
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={setActiveSlideIndex}
          />
        )}

        {activeTab === 'agencies' && (
          <AgenciesTab content={ASSIGNMENT_CONTENT} />
        )}

        {activeTab === 'cases' && <CasesTab content={ASSIGNMENT_CONTENT} />}

        {activeTab === 'model' && (
          <FiveGatesTab content={ASSIGNMENT_CONTENT} />
        )}

        {activeTab === 'references' && (
          <ReferencesTab content={ASSIGNMENT_CONTENT} />
        )}

        {activeTab === 'downloads' && (
          <DownloadsTab
            content={ASSIGNMENT_CONTENT}
            onOpenSlides={() => handleSelectTab('slides')}
          />
        )}

        <footer>
          <div>
            <strong>{footer.university}</strong>
            <p>
              {footer.course} · {footer.topic}
            </p>
          </div>
          <span className="small" style={{ color: '#b8c8dc' }}>
            {footer.note}
          </span>
        </footer>
      </main>
    </>
  );
}
