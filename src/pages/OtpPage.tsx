import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { VlmLogo } from '../components/branding/VlmLogo';
import { VlmBackground } from '../components/layout/AppShell';
import type { UserRole } from '../types/userRole';
import { getModuleLabel } from '../types/userRole';
import { navigateAfterOtpVerify } from '../utils/authNavigation';

export default function OtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { role = 'student', phone = '' } = (location.state as { role?: UserRole; phone?: string }) ?? {};
  const [otp, setOtp] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(58);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const maskedPhone =
    phone.length >= 10
      ? `+91 ${phone.substring(0, 2)}****${phone.substring(phone.length - 4)}`
      : `+91 ${phone}`;

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 3) inputs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const verify = () => {
    if (otp.join('').length < 4) {
      alert('Please enter the complete 4-digit OTP');
      return;
    }
    navigateAfterOtpVerify(navigate, role);
  };

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <VlmBackground>
      <div className="page px-24" style={{ paddingTop: 20, paddingBottom: 24 }}>
        <div style={{ textAlign: 'center' }}>
          <VlmLogo size="small" />
          <p className="text-gold" style={{ marginTop: 10, fontSize: 11, fontWeight: 600, letterSpacing: 2.5 }}>
            {getModuleLabel(role)}
          </p>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginTop: 24 }}>Verification Required</h1>
        <p className="text-secondary" style={{ marginTop: 8, fontSize: 14, lineHeight: 1.4 }}>
          We've sent a 4-digit code to your mobile number.
        </p>

        <div className="glass-card" style={{ marginTop: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 600 }}>Verify your Mobile</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
            <span style={{ fontWeight: 600 }}>{maskedPhone}</span>
            <span style={{ color: '#22c55e' }}>✓</span>
          </div>
          <p style={{ fontSize: 11, color: '#22c55e', fontWeight: 500 }}>verified</p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                className="input-field"
                style={{ width: 58, height: 58, textAlign: 'center', fontSize: 22, fontWeight: 700, padding: 0 }}
                maxLength={1}
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
              />
            ))}
          </div>

          <p className="text-gold" style={{ marginTop: 20, fontSize: 13, fontWeight: 500 }}>
            🕐 Time remaining: {mins}:{secs}
          </p>
          <p style={{ marginTop: 12, fontSize: 13, color: '#9ca3af' }}>
            Didn't receive code?{' '}
            <button
              type="button"
              className="link"
              style={{ fontWeight: 600, textDecoration: seconds > 0 ? 'none' : 'underline' }}
              disabled={seconds > 0}
              onClick={() => { setSeconds(58); setOtp(['', '', '', '']); inputs.current[0]?.focus(); }}
            >
              Resend OTP
            </button>
          </p>
        </div>

        <button type="button" className="btn-primary" style={{ marginTop: 16 }} onClick={verify}>
          Verify & Continue
        </button>
      </div>
    </VlmBackground>
  );
}
