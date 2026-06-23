import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/AppShell';
import { StudentBottomNav, handleStudentNav } from '../components/layout/StudentBottomNav';

const sessions = [
  { name: 'Prof. Priya Sharma', subject: 'Science', date: '14 Mar 2026, 4:00 PM', type: 'Live Online Class', rating: 4.8, initials: 'PS', color: '#6366f1' },
  { name: 'Rahul Khanna', subject: 'IIT JEE Math', date: '12 Mar 2026, 6:30 PM', type: 'Live Class', rating: 4.6, initials: 'RK', color: '#0ea5e9' },
  { name: 'Aditi Patel', subject: 'Biology', date: '10 Mar 2026, 3:00 PM', type: 'AI Mentor Session', rating: 4.9, initials: 'AP', color: '#14b8a6' },
];

export default function SessionHistoryPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="page">
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px 0' }}>
          <h1 style={{ flex: 1, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, letterSpacing: 1.2 }}>SESSION HISTORY</h1>
          <button type="button" style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20, padding: 8, cursor: 'pointer' }}>🔍</button>
          <button type="button" style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20, padding: 8, cursor: 'pointer' }}>⚙️</button>
        </div>

        <div className="page-scroll" style={{ padding: '16px 20px' }}>
          {sessions.map((s) => (
            <div key={s.name} style={{ padding: 14, borderRadius: 16, background: '#14141c', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${s.color}40`, border: `1px solid ${s.color}66`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{s.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{s.name}</div>
                  <p className="text-secondary" style={{ fontSize: 11, marginTop: 8 }}>🔬 {s.subject}</p>
                  <p className="text-secondary" style={{ fontSize: 11, marginTop: 4 }}>📅 {s.date}</p>
                  <p className="text-secondary" style={{ fontSize: 11, marginTop: 4 }}>📹 {s.type}</p>
                </div>
                <div style={{ color: '#fbbf24', fontWeight: 700, fontSize: 14 }}>{s.rating} ⭐</div>
              </div>
              <div style={{ textAlign: 'right', marginTop: 12 }}>
                <button type="button" style={{ padding: '8px 16px', borderRadius: 20, border: '1px solid rgba(59,130,246,0.5)', background: 'rgba(59,130,246,0.15)', color: '#60a5fa', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
                  View Details ›
                </button>
              </div>
            </div>
          ))}
        </div>
        <StudentBottomNav activeTab="history" onTabSelected={(tab) => handleStudentNav(tab, navigate, alert)} />
      </div>
    </DashboardLayout>
  );
}
