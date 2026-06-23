import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { VlmLogo } from '../components/branding/VlmLogo';
import { VlmBackground } from '../components/layout/AppShell';
import type { UserRole } from '../types/userRole';
import { getModuleLabel, getWelcomeMessage } from '../types/userRole';
import { navigateAfterLogin } from '../utils/authNavigation';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = (location.state as { role?: UserRole })?.role ?? 'student';
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const goOtp = () => {
    if (phone.trim().length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    navigate('/otp', { state: { role, phone: phone.trim() } });
  };

  return (
    <VlmBackground>
      <div className="page-scroll px-24" style={{ paddingTop: 20, paddingBottom: 32 }}>
        <div style={{ textAlign: 'center' }}>
          <VlmLogo size="small" />
          <p className="text-gold" style={{ marginTop: 10, fontSize: 11, fontWeight: 600, letterSpacing: 2.5 }}>
            {getModuleLabel(role)}
          </p>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginTop: 20 }}>{getWelcomeMessage(role)}</h1>

        <div className="glass-card" style={{ marginTop: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Login with Mobile OTP</p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#1a1a2e',
              borderRadius: 12,
              border: '1px solid #2d2d44',
            }}
          >
            <span style={{ padding: '0 12px' }}>🇮🇳 +91</span>
            <div style={{ width: 1, height: 24, background: '#2d2d44' }} />
            <input
              className="input-field"
              style={{ border: 'none', flex: 1, background: 'transparent' }}
              placeholder="Phone Number"
              inputMode="numeric"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              onKeyDown={(e) => e.key === 'Enter' && goOtp()}
            />
            <button type="button" onClick={goOtp} style={{ background: 'none', border: 'none', padding: 12, cursor: 'pointer', color: '#3b82f6', fontSize: 18 }}>
              →
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ fontSize: 10, color: '#6b7280', fontWeight: 600, letterSpacing: 1 }}>OR LOGIN WITH</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
          </div>

          <div className="field-group">
            <label className="input-label">Email Address</label>
            <input className="input-field" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                className="input-field"
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: 12, top: 12, background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer' }}
              >
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          <div style={{ textAlign: 'right', marginBottom: 16 }}>
            <button type="button" className="link">Forgot Password?</button>
          </div>
          <button type="button" className="btn-primary" onClick={() => navigateAfterLogin(navigate, role)}>
            Login to Dashboard
          </button>
        </div>

        <button
          type="button"
          style={{
            width: '100%',
            height: 50,
            marginTop: 20,
            borderRadius: 14,
            border: '1px solid rgba(255,255,255,0.1)',
            background: '#fff',
            color: '#1f2937',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          G Continue with Google
        </button>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#9ca3af' }}>
          Don't have an account? <button type="button" className="link" style={{ fontSize: 13, fontWeight: 600 }}>Request Access</button> ℹ️
        </p>
      </div>
    </VlmBackground>
  );
}
