import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ParentHeader } from '../../components/layout/ParentLayout';

export default function ParentAddChildPage() {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState('');
  const [mobile, setMobile] = useState('');
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="parent-page">
      <ParentHeader
        title="Add Your Child"
        showBack
        onBack={() => navigate('/roles')}
      />
      <div className="parent-scroll">
        <div className="parent-card glow-cyan">
          <div className="parent-input-wrap">
            <span>🎓</span>
            <input
              placeholder="EG. VLM-12345"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
            <span style={{ color: '#6b7280', fontSize: 12 }}>✏️</span>
          </div>
          <label style={{ fontSize: 11, color: '#9ca3af', marginBottom: 8, display: 'block' }}>Student ID</label>

          <div className="parent-input-wrap" style={{ marginTop: 16 }}>
            <span>📱</span>
            <input
              placeholder="Enter child's school number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              inputMode="numeric"
            />
          </div>
          <label style={{ fontSize: 11, color: '#9ca3af', display: 'block' }}>Mobile Number</label>

          <p style={{ fontSize: 13, fontWeight: 600, margin: '20px 0 10px', color: '#fff' }}>Scan QR Code</p>
          <button type="button" className="parent-btn-gold-outline">📷 Scan Now</button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#9ca3af', margin: '16px 0' }}>
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          I agree with the terms & conditions
        </label>
      </div>
      <div style={{ padding: '0 20px 24px' }}>
        <button
          type="button"
          className="parent-btn-send"
          onClick={() => navigate('/parent/dashboard', { replace: true })}
        >
          Send Request
        </button>
      </div>
    </div>
  );
}
