import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/AppShell';
import { StudentBottomNav, handleStudentNav } from '../components/layout/StudentBottomNav';

const features = [
  { title: 'ASK DOUBT', icon: '❓', color: '#2dd4bf', route: '/ask-doubt' },
  { title: 'AI TUTOR', icon: '🤖', color: '#a855f7', route: '/ai-tutor' },
  { title: 'LIVE TEACHER', icon: '🎧', color: '#f97316', badge: 'NEW' },
  { title: 'DAILY MCQ TASK', icon: '✅', color: '#22d3ee', sub: 'Completed: 3/5' },
  { title: 'LEADERBOARD RANK', icon: '🏆', color: '#ec4899', sub: 'Your Rank: #12\n↑+3 Positions', subColor: '#22c55e' },
  { title: 'REWARD POINTS', icon: '🪙', color: '#fbbf24', sub: 'Total: 1250 pts' },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="page">
        <div className="page-scroll" style={{ padding: '12px 20px 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎓</div>
            <div style={{ position: 'relative' }}>🔔<span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, background: 'red', borderRadius: '50%' }} /></div>
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginTop: 16 }}>Hi Aryan 👋</h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            {features.map((f) => (
              <button
                key={f.title}
                type="button"
                onClick={() => f.route && navigate(f.route)}
                style={{
                  position: 'relative',
                  textAlign: 'left',
                  padding: 14,
                  borderRadius: 16,
                  border: `1.2px solid ${f.color}99`,
                  background: '#14141c',
                  cursor: f.route ? 'pointer' : 'default',
                  minHeight: 110,
                  boxShadow: `0 0 12px ${f.color}20`,
                }}
              >
                {f.badge && <span style={{ position: 'absolute', top: 8, right: 8, fontSize: 8, fontWeight: 800, background: '#f97316', padding: '2px 6px', borderRadius: 6 }}>{f.badge}</span>}
                <div style={{ fontSize: 22, marginBottom: 8 }}>{f.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>{f.title}</div>
                {f.sub && <div style={{ fontSize: 10, color: f.subColor ?? '#9ca3af', marginTop: 4, whiteSpace: 'pre-line', lineHeight: 1.3 }}>{f.sub}</div>}
              </button>
            ))}
          </div>

          <div style={{ marginTop: 14, padding: 16, borderRadius: 16, background: '#14141c', border: '1px solid rgba(99,102,241,0.5)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 22 }}>🕐</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800 }}>SPIN & WIN TIMER</div>
              <div className="text-secondary" style={{ fontSize: 12 }}>Next Spin in: 00:45:12</div>
            </div>
            <span style={{ padding: '10px 16px', borderRadius: 20, background: 'linear-gradient(135deg,#fbbf24,#f97316)', color: '#000', fontSize: 11, fontWeight: 800 }}>SPIN NOW</span>
          </div>

          <div style={{ marginTop: 14, padding: 16, borderRadius: 16, background: '#14141c', border: '1px solid rgba(59,130,246,0.5)' }}>
            <div style={{ fontSize: 11, fontWeight: 800 }}>UPCOMING LIVE CLASS</div>
            <p className="text-secondary" style={{ fontSize: 12, marginTop: 10 }}>Topic: JEE Main: Organic Chemistry</p>
            <p className="text-secondary" style={{ fontSize: 12 }}>Time: 2:00 PM IST (Today)</p>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 12, gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(59,130,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>DS</div>
              <span style={{ fontWeight: 600, flex: 1 }}>Dr. Sharma</span>
              <span style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid #3b82f6', fontSize: 10, fontWeight: 700, color: '#60a5fa' }}>JOIN LIVE 00:45:12</span>
            </div>
          </div>

          <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.8, marginTop: 20 }}>SHORT LIVE SESSIONS</p>
          <div style={{ marginTop: 10, padding: 12, height: 90, borderRadius: 14, background: '#14141c', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: 12 }}>
            <div style={{ width: 100, borderRadius: 10, background: '#1e293b', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ position: 'absolute', top: 6, left: 6, fontSize: 8, fontWeight: 800, background: 'red', padding: '2px 6px', borderRadius: 4 }}>LIVE</span>
              ▶️
            </div>
            <p style={{ fontWeight: 600, fontSize: 13, alignSelf: 'center' }}>5 Min: Complex Numbers Trick</p>
          </div>

          <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.8, marginTop: 20 }}>SHORT VIDEO FEED</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {[0, 1].map((i) => (
              <div key={i} style={{ flex: 1, height: 120, borderRadius: 12, background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, color: 'rgba(255,255,255,0.3)' }}>▶</div>
            ))}
          </div>
        </div>
        <StudentBottomNav activeTab="home" onTabSelected={(tab) => handleStudentNav(tab, navigate, alert)} />
      </div>
    </DashboardLayout>
  );
}
