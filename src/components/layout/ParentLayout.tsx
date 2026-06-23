import { useNavigate } from 'react-router-dom';

export type ParentNavTab = 'dashboard' | 'learning' | 'planning' | 'messages' | 'profile';

const tabs: { id: ParentNavTab; label: string; icon: string; path: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠', path: '/parent/dashboard' },
  { id: 'learning', label: 'Learning', icon: '📖', path: '/parent/live-activity' },
  { id: 'planning', label: 'Planning', icon: '📅', path: '/parent/doubt-history' },
  { id: 'messages', label: 'Messages', icon: '💬', path: '/parent/messages' },
  { id: 'profile', label: 'Profile', icon: '👤', path: '/parent/performance' },
];

export function ParentBottomNav({ activeTab }: { activeTab: ParentNavTab }) {
  const navigate = useNavigate();

  return (
    <nav className="parent-bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`parent-nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => {
            if (tab.id === 'messages') {
              alert('Messages coming soon');
              return;
            }
            navigate(tab.path, { replace: true });
          }}
        >
          <span className="parent-nav-icon">{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function ParentHeader({
  title,
  showBack = false,
  onBack,
}: {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
}) {
  return (
    <div className="parent-header">
      {showBack ? (
        <button type="button" className="parent-back-btn" onClick={onBack}>←</button>
      ) : (
        <div className="parent-back-spacer" />
      )}
      <div className="parent-brand">
        <div className="parent-brand-logo">VLM <span>ACADEMY</span></div>
        <div className="parent-brand-sub">PARENT PROFILE</div>
        <h1 className="parent-page-title">{title}</h1>
      </div>
    </div>
  );
}
