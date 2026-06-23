import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VlmBackground } from '../components/layout/AppShell';

export default function CreateProfilePage() {
  const navigate = useNavigate();
  const [medium, setMedium] = useState('English');
  const [preferred, setPreferred] = useState<Set<string>>(new Set(['Mathematics']));
  const [weak, setWeak] = useState<Set<string>>(new Set(['Social Studies']));

  const toggle = (set: Set<string>, val: string, setter: (s: Set<string>) => void) => {
    const next = new Set(set);
    next.has(val) ? next.delete(val) : next.add(val);
    setter(next);
  };

  return (
    <VlmBackground>
      <div className="page">
        <div style={{ display: 'flex', alignItems: 'center', padding: '8px 8px 0' }}>
          <button type="button" onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20, padding: 12, cursor: 'pointer' }}>←</button>
          <h1 style={{ fontSize: 18, fontWeight: 700 }}>Create Your Profile</h1>
        </div>
        <div className="page-scroll px-24" style={{ paddingBottom: 24 }}>
          <p className="text-cyan" style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>VLM Academy Onboarding</p>
          <p className="text-secondary" style={{ fontSize: 12, marginTop: 6, lineHeight: 1.5 }}>
            Welcome to the VLM advanced student learning platform. Let us set up your profile to personalize your experience.
          </p>

          <div className="section-card" style={{ marginTop: 20 }}>
            <h3>Personal Details</h3>
            <div className="field-group"><label className="input-label">Full Name</label><input className="input-field" placeholder="Enter your full name" /></div>
            <div className="field-group"><label className="input-label">Nickname (Student Profile Setup)</label><input className="input-field" placeholder="What should we call you?" /></div>
          </div>

          <div className="section-card">
            <h3>Education</h3>
            <div className="row-2">
              <div className="field-group"><label className="input-label">Class</label><select className="input-field" defaultValue="Class 9th"><option>Class 9th</option><option>Class 10th</option><option>Class 11th</option><option>Class 12th</option></select></div>
              <div className="field-group"><label className="input-label">Board</label><select className="input-field" defaultValue="CBSE"><option>CBSE</option><option>ICSE</option><option>State Board</option></select></div>
            </div>
            <label className="input-label">Medium</label>
            <div className="flex-row" style={{ marginTop: 8 }}>
              {['English', 'Hindi'].map((m) => (
                <button key={m} type="button" className={`medium-pill ${medium === m ? 'selected' : ''}`} onClick={() => setMedium(m)}>{m}</button>
              ))}
            </div>
          </div>

          <div className="section-card">
            <h3>Location & Contact</h3>
            <div className="field-group"><label className="input-label">City</label><input className="input-field" placeholder="Enter your city" /></div>
            <div className="field-group"><label className="input-label">State</label><select className="input-field" defaultValue="Maharashtra"><option>Maharashtra</option><option>Delhi</option><option>Karnataka</option><option>Gujarat</option></select></div>
            <label className="input-label">Parent Mobile number</label>
            <div style={{ display: 'flex', background: '#1a1a2e', borderRadius: 12, border: '1px solid #2d2d44', marginTop: 8 }}>
              <span style={{ padding: '13px 12px', borderRight: '1px solid #2d2d44' }}>🇮🇳 +91</span>
              <input className="input-field" style={{ border: 'none', flex: 1 }} placeholder="Parent phone number" maxLength={10} />
            </div>
          </div>

          <div className="section-card">
            <h3>Your Academic Preferences</h3>
            <p className="text-secondary" style={{ fontSize: 12, marginBottom: 10 }}>Preferred Subjects:</p>
            {['Mathematics', 'Physics', 'Chemistry'].map((s) => (
              <button key={s} type="button" className={`pill-chip ${preferred.has(s) ? 'selected' : ''}`} onClick={() => toggle(preferred, s, setPreferred)}>{s}</button>
            ))}
            <p className="text-secondary" style={{ fontSize: 12, margin: '16px 0 10px' }}>Weak Subjects:</p>
            {['Social Studies', 'Geography'].map((s) => (
              <button key={s} type="button" className={`pill-chip ${weak.has(s) ? 'selected' : ''}`} onClick={() => toggle(weak, s, setWeak)}>{s}</button>
            ))}
          </div>
        </div>
        <div className="px-24" style={{ paddingBottom: 24 }}>
          <button type="button" className="btn-glow" onClick={() => navigate('/onboarding')}>Continue</button>
        </div>
      </div>
    </VlmBackground>
  );
}
