import { useNavigate } from 'react-router-dom';
import { VlmBackground } from '../components/layout/AppShell';

const aiResponse = `Sure! Let's solve 3x² - 5x + 2 = 0 step by step.

Step 1: Identify coefficients
a = 3, b = -5, c = 2

Step 2: Use the quadratic formula
x = (-b ± √(b² - 4ac)) / 2a

Step 3: Calculate discriminant
D = (-5)² - 4(3)(2) = 25 - 24 = 1

Step 4: Find roots
x = (5 ± √1) / 6
x = (5 ± 1) / 6

Answer: x = 1 or x = 2/3`;

const quickActions = ['Simplify', 'Example', 'Explain in Hindi', 'Practice Question'];

export default function AiTutorPage() {
  const navigate = useNavigate();

  return (
    <VlmBackground>
      <div className="page">
        <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px', gap: 8 }}>
          <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer' }}>←</button>
          <h1 style={{ flex: 1, fontSize: 16, fontWeight: 700 }}>AI Tutor - Active Learning</h1>
          <span style={{ fontSize: 10, padding: '6px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
            AI Credits: <strong style={{ color: '#22d3ee' }}>1250 / 2000</strong>
          </span>
        </div>

        <div className="page-scroll" style={{ padding: '8px 16px' }}>
          <div style={{ textAlign: 'right', marginBottom: 4 }}>
            <span className="text-muted" style={{ fontSize: 11, marginRight: 48 }}>Aryan</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 16 }}>
            <div style={{ maxWidth: '80%', padding: 14, borderRadius: '16px 16px 4px 16px', background: '#e8e8ec', color: '#1f2937', fontSize: 13, lineHeight: 1.45 }}>
              Hi AI Tutor, I'm stuck on this math problem. Can you help me solve 3x² - 5x + 2 = 0?
            </div>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(236,72,153,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>A</div>
          </div>

          <p style={{ fontSize: 11, fontWeight: 600, color: '#a855f7', marginBottom: 4 }}>VLM AI Tutor</p>
          <div style={{ padding: 16, borderRadius: 16, background: 'rgba(20,20,31,0.8)', border: '1px solid rgba(168,85,247,0.5)', fontSize: 13, lineHeight: 1.55, whiteSpace: 'pre-line' }}>
            {aiResponse}
          </div>
        </div>

        <div style={{ padding: '0 16px 8px', display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', border: '1.5px solid rgba(34,211,238,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, boxShadow: '0 0 12px rgba(34,211,238,0.25)' }}>🤖</div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', flex: 1 }}>
            {quickActions.map((a) => (
              <button key={a} type="button" style={{ minWidth: 72, padding: '10px 6px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', background: '#14141c', color: '#9ca3af', fontSize: 9, fontWeight: 600, cursor: 'pointer' }}>{a}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: '0 16px 16px', display: 'flex', gap: 10 }}>
          <div style={{ flex: 1, height: 48, display: 'flex', alignItems: 'center', padding: '0 12px', borderRadius: 24, background: '#14141c', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span style={{ marginRight: 10 }}>🖼</span>
            <input placeholder="Ask another question..." style={{ flex: 1, background: 'none', border: 'none', color: '#fff', outline: 'none', fontSize: 13 }} />
            <span>🎤</span>
          </div>
          <button type="button" style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'linear-gradient(135deg,#3b82f6,#2563eb)', color: '#fff', fontSize: 18, cursor: 'pointer', boxShadow: '0 0 12px rgba(59,130,246,0.4)' }}>➤</button>
        </div>
      </div>
    </VlmBackground>
  );
}
