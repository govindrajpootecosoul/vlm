import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ParentBottomNav } from '../../components/layout/ParentLayout';

const doubts = [
  { subject: 'Physics — Thermodynamics', status: 'SOLVED', badge: 'parent-badge-solved', teacher: 'Prof. Sam Kent', time: '10:30 AM | 14 Oct', snippet: 'Can you explain the second law of thermodynamics?', initials: 'SK' },
  { subject: 'Mathematics — Algebra', status: 'ONGOING', badge: 'parent-badge-ongoing', teacher: 'Dr. Priya Nair', time: '2:15 PM | 15 Oct', snippet: 'How do I solve quadratic equations by factoring?', initials: 'PN' },
  { subject: 'Biology — Cell Structure', status: 'PENDING', badge: 'parent-badge-pending', teacher: 'Awaiting Teacher', time: '9:00 AM | 16 Oct', snippet: 'What is the difference between plant and animal cells?', initials: '?' },
];

type Tab = 'all' | 'solved' | 'pending';

export default function ParentDoubtHistoryPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('all');

  const filtered = doubts.filter((d) => {
    if (tab === 'all') return true;
    if (tab === 'solved') return d.status === 'SOLVED';
    return d.status === 'PENDING' || d.status === 'ONGOING';
  });

  return (
    <div className="parent-page">
      <div style={{ display: 'flex', alignItems: 'center', padding: '16px 20px 0' }}>
        <button type="button" className="parent-back-btn" onClick={() => navigate('/parent/dashboard')}>←</button>
        <h1 style={{ flex: 1, textAlign: 'center', fontSize: 18, fontWeight: 700, marginRight: 36 }}>Doubt History</h1>
        <button type="button" style={{ background: 'none', border: 'none', color: '#ffd700', fontSize: 18, cursor: 'pointer' }}>⚙️</button>
      </div>

      <div className="parent-scroll" style={{ paddingTop: 12 }}>
        <div className="parent-tabs">
          {(['all', 'solved', 'pending'] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              className={`parent-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'all' ? 'All Doubts' : t === 'solved' ? 'Solved' : 'Pending'}
            </button>
          ))}
        </div>

        {filtered.map((d) => (
          <div key={d.subject} className="parent-doubt-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{d.subject}</div>
              <span className={d.badge}>{d.status}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div className="parent-avatar" style={{ width: 32, height: 32, fontSize: 11 }}>{d.initials}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{d.teacher}</div>
                <div style={{ fontSize: 10, color: '#6b7280' }}>{d.time}</div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.45 }}>{d.snippet}</p>
          </div>
        ))}
      </div>
      <ParentBottomNav activeTab="planning" />
    </div>
  );
}
