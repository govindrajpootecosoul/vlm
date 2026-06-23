import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VlmLogo } from '../components/branding/VlmLogo';
import { VlmBackground } from '../components/layout/AppShell';

const slides = [
  { title: '24x7 Live Teacher Support', subtitle: 'Get instant help anytime through chat, audio, or video.' },
  { title: 'Ask Doubts Anytime', subtitle: 'Submit text or image-based doubts and get expert guidance.' },
  { title: 'Track Your Progress', subtitle: 'Monitor your learning journey with detailed reports and analytics.' },
  { title: 'Personalized Learning', subtitle: 'Get content tailored to your class, board, and subject preferences.' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);

  const goPlan = () => navigate('/learning-plan', { replace: true });
  const onNext = () => (page < slides.length - 1 ? setPage(page + 1) : goPlan());

  return (
    <VlmBackground>
      <div className="page" style={{ textAlign: 'center', padding: '24px 32px' }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, letterSpacing: 3, color: '#9ca3af' }}>VLM ACADEMY</p>
        <div style={{ margin: '24px 0 40px' }}><VlmLogo /></div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.25 }}>{slides[page].title}</h2>
          <p className="text-secondary" style={{ marginTop: 14, fontSize: 14, lineHeight: 1.5 }}>{slides[page].subtitle}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, margin: '28px 0' }}>
          {slides.map((_, i) => (
            <div key={i} style={{ width: i === page ? 20 : 8, height: 8, borderRadius: 4, background: i === page ? '#fff' : 'rgba(107,114,128,0.5)', transition: 'width 0.25s' }} />
          ))}
        </div>
        <button type="button" className="btn-glow" onClick={onNext}>Next</button>
        <div style={{ textAlign: 'right', marginTop: 16 }}>
          <button type="button" onClick={goPlan} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: 14 }}>Skip</button>
        </div>
      </div>
    </VlmBackground>
  );
}
