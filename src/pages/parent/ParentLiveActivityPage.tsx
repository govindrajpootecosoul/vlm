import { ParentBottomNav, ParentHeader } from '../../components/layout/ParentLayout';

export default function ParentLiveActivityPage() {
  return (
    <div className="parent-page">
      <ParentHeader title="Live Activity" />
      <div className="parent-scroll">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600 }}>Current Session Type</div>
            <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>Live Class</div>
          </div>
          <span className="parent-live-badge">
            <span className="parent-live-dot" />
            Live Now
          </span>
        </div>

        <div className="parent-card glow-gold">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <div className="parent-avatar" style={{ width: 48, height: 48, fontSize: 14 }}>SC</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Dr. Sarah Chen</div>
              <div style={{ fontSize: 13, color: '#22d3ee', marginTop: 2 }}>Mathematics</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: '#9ca3af' }}>🕐 9:30 AM — 10:30 AM</div>
          <div className="parent-progress-bar">
            <div className="parent-progress-fill" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#6b7280', marginTop: 6 }}>
            <span>Started</span>
            <span>45 min remaining</span>
          </div>
        </div>

        <button type="button" style={{ width: '100%', background: 'none', border: 'none', color: '#60a5fa', fontWeight: 600, fontSize: 14, cursor: 'pointer', marginTop: 8 }}>
          View Full Schedule →
        </button>
      </div>
      <ParentBottomNav activeTab="learning" />
    </div>
  );
}
