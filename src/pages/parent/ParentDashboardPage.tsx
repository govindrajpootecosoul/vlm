import { ParentBottomNav, ParentHeader } from '../../components/layout/ParentLayout';

export default function ParentDashboardPage() {
  return (
    <div className="parent-page">
      <ParentHeader title="Parent Dashboard" />
      <div className="parent-scroll">
        <div className="parent-child-row">
          <div className="parent-avatar">EW</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 17 }}>Ethan Williams</div>
            <div style={{ fontSize: 13, color: '#9ca3af', marginTop: 2 }}>Grade 5A</div>
          </div>
          <button type="button" style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid rgba(168,85,247,0.5)', background: 'rgba(168,85,247,0.15)', color: '#c4b5fd', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
            Switch Child
          </button>
        </div>

        <div className="parent-stat-grid">
          <div className="parent-stat-card glow-cyan">
            <div className="parent-gauge" style={{ margin: '0 auto 8px' }}>88%</div>
            <div className="parent-stat-label">ATTENDANCE</div>
          </div>
          <div className="parent-stat-card">
            <div className="parent-stat-value">4h 32m</div>
            <div className="parent-stat-label">⏱ STUDY TIME</div>
          </div>
          <div className="parent-stat-card">
            <div style={{ fontSize: 12, fontWeight: 700, color: '#f97316', lineHeight: 1.4 }}>Mathematics, Physics</div>
            <div className="parent-stat-label">📚 WEAK SUBJECTS</div>
          </div>
          <div className="parent-stat-card">
            <div className="parent-stat-value" style={{ color: '#22c55e' }}>25</div>
            <div className="parent-stat-label">✅ DOUBT SOLVED</div>
          </div>
        </div>

        <div className="parent-card glow-purple" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 28 }}>🛡️</span>
          <div>
            <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600 }}>Plan Status</div>
            <div style={{ fontWeight: 700, color: '#a855f7' }}>Active — Premium</div>
          </div>
        </div>

        <div className="parent-insight">
          <strong>AI Insight:</strong> Ethan is weak in Mathematics — extra practice recommended for upcoming exams.
        </div>
      </div>
      <ParentBottomNav activeTab="dashboard" />
    </div>
  );
}
