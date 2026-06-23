export type StudentNavTab = 'home' | 'doubt' | 'history' | 'live' | 'profile';

const tabs: { id: StudentNavTab; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'doubt', label: 'Doubt', icon: '❓' },
  { id: 'history', label: 'History', icon: '🕐' },
  { id: 'live', label: 'Live', icon: '▶️' },
  { id: 'profile', label: 'Profile', icon: '👤' },
];

export function StudentBottomNav({
  activeTab,
  onTabSelected,
}: {
  activeTab: StudentNavTab;
  onTabSelected: (tab: StudentNavTab) => void;
}) {
  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabSelected(tab.id)}
        >
          <span style={{ fontSize: 18 }}>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function handleStudentNav(
  tab: StudentNavTab,
  navigate: (path: string, opts?: { replace?: boolean }) => void,
  showSnack?: (msg: string) => void,
) {
  switch (tab) {
    case 'home':
      navigate('/dashboard', { replace: true });
      break;
    case 'doubt':
      navigate('/ask-doubt', { replace: true });
      break;
    case 'history':
      navigate('/session-history', { replace: true });
      break;
    case 'live':
    case 'profile':
      showSnack?.(`${tab[0].toUpperCase()}${tab.slice(1)} coming soon`);
      break;
  }
}
