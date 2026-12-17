import type { NavItem, TabId } from '../data/assignmentData';

interface HeaderNavProps {
  university: string;
  facultySubtitle: string;
  uumCrestSrc: string;
  navItems: NavItem[];
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  fullWide?: boolean;
}

export function HeaderNav({
  university,
  facultySubtitle,
  uumCrestSrc,
  navItems,
  activeTab,
  onSelectTab,
  fullWide = false,
}: HeaderNavProps) {
  return (
    <header className={fullWide ? 'header-fullwide' : undefined}>
      <div className="head">
        <button
          type="button"
          className="brand"
          onClick={() => onSelectTab('home')}
        >
          <div className="seal-logo">
            <img
              src={uumCrestSrc}
              alt="Universiti Utara Malaysia Official Crest"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            {university}
            <small>{facultySubtitle}</small>
          </div>
        </button>

        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeTab === item.id ? 'active' : undefined}
              onClick={() => onSelectTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
