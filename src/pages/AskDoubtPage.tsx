import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/AppShell';
import { StudentBottomNav, handleStudentNav } from '../components/layout/StudentBottomNav';

const sessionTypes = [
  { id: 'AI Tutor', title: 'AI Tutor', sub: 'Instant Help from AI', icon: '🤖' },
  { id: 'Human Chat', title: 'Human Chat', sub: 'Expert Educator', icon: '💬' },
  { id: 'Audio Call', title: 'Audio Call', sub: 'Live Discussion', icon: '📞' },
];

export default function AskDoubtPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [session, setSession] = useState('AI Tutor');

  return (
    <DashboardLayout>
      <div className="page">
        <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 0' }}>
          <button type="button" onClick={() => navigate('/dashboard')} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', background: 'none', color: '#fff', cursor: 'pointer' }}>‹</button>
          <h1 style={{ flex: 1, textAlign: 'center', fontSize: 17, fontWeight: 700 }}>Ask Your Doubt</h1>
          <div style={{ position: 'relative', width: 36, textAlign: 'right' }}>🔔</div>
        </div>

        <div className="page-scroll" style={{ padding: '16px 20px' }}>
          <div className="field-group">
            <label className="input-label">Select Subject</label>
            <select className="input-field" defaultValue="Mathematics" style={{ borderColor: 'rgba(45,212,191,0.4)' }}>
              <option>Mathematics</option><option>Physics</option><option>Chemistry</option><option>Biology</option>
            </select>
          </div>
          <div className="field-group">
            <label className="input-label">Select Chapter</label>
            <select className="input-field" defaultValue="Algebra" style={{ borderColor: 'rgba(45,212,191,0.4)' }}>
              <option>Algebra</option><option>Geometry</option><option>Trigonometry</option><option>Calculus</option>
            </select>
          </div>
          <label className="input-label">Your Question</label>
          <textarea
            className="input-field"
            style={{ borderColor: 'rgba(45,212,191,0.4)', marginTop: 8 }}
            placeholder="Type your detailed question here..."
            maxLength={1000}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <p style={{ textAlign: 'right', fontSize: 11, color: '#6b7280', marginTop: 4 }}>{question.length} / 1000</p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Attach Image (Optional)</span>
            <span className="text-muted" style={{ fontSize: 11 }}>Added: 0/3 images</span>
          </div>
          <div className="flex-row" style={{ marginTop: 12 }}>
            {['📷 Take Photo', '🖼 Upload Image'].map((label) => (
              <button key={label} type="button" style={{ flex: 1, height: 48, borderRadius: 12, border: '1px solid rgba(45,212,191,0.5)', background: 'transparent', color: '#2dd4bf', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>{label}</button>
            ))}
          </div>

          <p style={{ fontWeight: 600, fontSize: 13, marginTop: 24 }}>Choose Session Type</p>
          {sessionTypes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSession(s.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: 14,
                marginTop: 10,
                borderRadius: 14,
                border: session === s.id ? '1.5px solid #2dd4bf' : '1px solid rgba(255,255,255,0.08)',
                background: '#14141c',
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: session === s.id ? '0 0 12px rgba(45,212,191,0.15)' : 'none',
              }}
            >
              <span style={{ fontSize: 22, width: 42, textAlign: 'center' }}>{s.icon}</span>
              <div>
                <div style={{ fontWeight: 700, color: '#fff' }}>{s.title}</div>
                <div className="text-secondary" style={{ fontSize: 12 }}>{s.sub}</div>
              </div>
            </button>
          ))}
        </div>
        <StudentBottomNav activeTab="doubt" onTabSelected={(tab) => handleStudentNav(tab, navigate, alert)} />
      </div>
    </DashboardLayout>
  );
}
