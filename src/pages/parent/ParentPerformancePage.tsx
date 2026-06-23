import { ParentBottomNav, ParentHeader } from '../../components/layout/ParentLayout';

const barData = [
  { label: 'Math', last: 85, avg: 70 },
  { label: 'Sci', last: 72, avg: 68 },
  { label: 'Hist', last: 90, avg: 75 },
  { label: 'Bio', last: 65, avg: 72 },
  { label: 'Lang', last: 88, avg: 80 },
];

export default function ParentPerformancePage() {
  return (
    <div className="parent-page">
      <ParentHeader title="Performance Analytics" />
      <div className="parent-scroll">
        <div className="parent-card">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.8 }}>OVERALL PROGRESS TREND — LAST 4 WEEKS</div>
          <svg viewBox="0 0 280 100" style={{ width: '100%', height: 100, marginTop: 12 }}>
            <polyline
              fill="none"
              stroke="#22d3ee"
              strokeWidth="2.5"
              points="10,80 70,65 140,50 210,35 270,25"
            />
            {[[10,80],[70,65],[140,50],[210,35],[270,25]].map(([x,y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill="#22d3ee" />
            ))}
          </svg>
        </div>

        <div className="parent-card">
          <div style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.8 }}>SUBJECT WISE PERFORMANCE</div>
          <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 10 }}>
            <span><span style={{ color: '#3b82f6' }}>■</span> Last Exam</span>
            <span><span style={{ color: '#fbbf24' }}>■</span> Class Average</span>
          </div>
          <div className="parent-chart-placeholder" style={{ height: 140 }}>
            {barData.map((d) => (
              <div key={d.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
                <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 100 }}>
                  <div className="parent-bar" style={{ height: `${d.last}%`, background: 'linear-gradient(180deg,#3b82f6,#2563eb)', width: 10 }} />
                  <div className="parent-bar" style={{ height: `${d.avg}%`, background: 'linear-gradient(180deg,#fbbf24,#f59e0b)', width: 10 }} />
                </div>
                <span style={{ fontSize: 9, color: '#6b7280' }}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="parent-stat-grid">
          <div className="parent-stat-card">
            <div className="parent-gauge" style={{ margin: '0 auto 8px' }}>88%</div>
            <div className="parent-stat-label">MCQ ACCURACY</div>
          </div>
          <div className="parent-stat-card" style={{ textAlign: 'left' }}>
            <div className="parent-stat-label" style={{ marginBottom: 8 }}>WEAK TOPICS</div>
            <div style={{ fontSize: 11, color: '#f97316', lineHeight: 1.5 }}>Algebra, Solar System, Thermodynamics</div>
          </div>
        </div>

        <div className="parent-card glow-cyan" style={{ textAlign: 'center' }}>
          <div className="parent-stat-label">STUDY HOURS</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#22d3ee' }}>28.5 hrs</div>
          <div style={{ fontSize: 12, color: '#22c55e', fontWeight: 600 }}>↑ +5% this week</div>
        </div>

        <button type="button" className="parent-btn-download" style={{ marginTop: 8, marginBottom: 8 }}>
          DOWNLOAD REPORT
        </button>
      </div>
      <ParentBottomNav activeTab="profile" />
    </div>
  );
}
