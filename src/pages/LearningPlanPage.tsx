import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VlmBackground } from '../components/layout/AppShell';

const plans = [
  { name: 'Basic', original: 1999, price: 999, color: '#0ea5e9', features: ['100 AI credits', '5 human chat credits', '60 audio/video minutes', '1 live class access'] },
  { name: 'Pro', original: 4999, price: 2499, color: '#6366f1', features: ['1000 AI credits', '50 human chat credits', '600 audio/video minutes', '10 live class access'] },
  { name: 'Premium', original: 9999, price: 4999, color: '#f59e0b', recommended: true, features: ['Unlimited AI credits', '500 human chat credits', 'Unlimited audio/video min', 'Unlimited live classes'] },
];

export default function LearningPlanPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(2);

  return (
    <VlmBackground>
      <div className="page">
        <div style={{ display: 'flex', alignItems: 'center', padding: '8px 8px 0' }}>
          <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20, padding: 12, cursor: 'pointer' }}>←</button>
          <h1 style={{ fontSize: 17, fontWeight: 700 }}>Choose Your Learning Plan</h1>
        </div>
        <div className="page-scroll" style={{ padding: '12px 20px' }}>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
            {plans.map((plan, i) => (
              <button
                key={plan.name}
                type="button"
                onClick={() => setSelected(i)}
                style={{
                  minWidth: 148,
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: selected === i ? '1.5px solid rgba(34,211,238,0.7)' : '1px solid rgba(255,255,255,0.08)',
                  background: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: 0,
                  boxShadow: selected === i ? '0 0 16px rgba(34,211,238,0.2)' : 'none',
                }}
              >
                <div style={{ padding: '14px 12px', background: `linear-gradient(135deg, ${plan.color}, ${plan.color}99)` }}>
                  {plan.recommended && <span style={{ fontSize: 8, fontWeight: 800, background: '#fbbf24', color: '#000', padding: '3px 8px', borderRadius: 6 }}>RECOMMENDED</span>}
                  <div style={{ fontWeight: 800, fontSize: 16, color: '#fff', marginTop: plan.recommended ? 6 : 0 }}>{plan.name}</div>
                  <div style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>₹{plan.price}<span style={{ fontSize: 10 }}>/mo</span></div>
                  <div style={{ fontSize: 10, textDecoration: 'line-through', color: 'rgba(255,255,255,0.6)' }}>₹{plan.original}/mo</div>
                </div>
                <div style={{ padding: 12, background: 'rgba(20,20,31,0.8)' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#fbbf24', padding: '4px 8px', borderRadius: 8, border: '1px solid rgba(251,191,36,0.4)', background: 'rgba(251,191,36,0.15)' }}>3 Days Free Trial</span>
                  {plan.features.map((f) => (
                    <p key={f} style={{ fontSize: 10, color: '#9ca3af', marginTop: 8, lineHeight: 1.4 }}>✦ {f}</p>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="px-24" style={{ paddingBottom: 24, textAlign: 'center' }}>
          <p className="text-secondary" style={{ fontSize: 13, marginBottom: 12 }}>Activate trial for ₹1</p>
          <button type="button" className="btn-glow" style={{ letterSpacing: 1, fontSize: 14 }} onClick={() => navigate('/dashboard', { replace: true })}>
            START 3-DAY TRIAL
          </button>
        </div>
      </div>
    </VlmBackground>
  );
}
