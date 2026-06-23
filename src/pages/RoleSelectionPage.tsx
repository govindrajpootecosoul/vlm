import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VlmBackground } from '../components/layout/AppShell';
import type { UserRole } from '../types/userRole';
import { roleConfig, userRoles } from '../types/userRole';

export default function RoleSelectionPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<UserRole>('student');

  return (
    <VlmBackground>
      <div className="page px-24" style={{ paddingTop: 32, paddingBottom: 24 }}>
        <p
          style={{
            textAlign: 'center',
            fontFamily: "'Playfair Display', serif",
            fontSize: 13,
            letterSpacing: 1.8,
            color: '#9ca3af',
            lineHeight: 1.5,
          }}
        >
          WELCOME, PLEASE SELECT YOUR ROLE
        </p>
        <div className="page-scroll" style={{ marginTop: 28, marginBottom: 16 }}>
          {userRoles.map((role) => {
            const cfg = roleConfig[role];
            const isSelected = selected === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => setSelected(role)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: 18,
                  marginBottom: 14,
                  borderRadius: 18,
                  border: isSelected ? '1.5px solid #fbbf24' : '1px solid rgba(255,255,255,0.2)',
                  background: 'rgba(30,30,46,0.4)',
                  boxShadow: isSelected ? '0 0 20px rgba(251,191,36,0.2)' : 'none',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                {isSelected && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      fontSize: 9,
                      fontWeight: 700,
                      color: '#fbbf24',
                      letterSpacing: 1,
                      padding: '4px 10px',
                      borderRadius: 12,
                      border: '1px solid rgba(251,191,36,0.5)',
                      background: 'rgba(251,191,36,0.15)',
                    }}
                  >
                    ACTIVE
                  </span>
                )}
                <div style={{ display: 'flex', gap: 16 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      background: isSelected ? 'rgba(251,191,36,0.12)' : 'rgba(255,255,255,0.05)',
                      border: isSelected ? '1px solid rgba(251,191,36,0.3)' : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {cfg.icon}
                  </div>
                  <div style={{ paddingRight: 48 }}>
                    <div style={{ fontWeight: 700, fontSize: 17, color: '#fff' }}>{cfg.label}</div>
                    <div style={{ fontSize: 13, color: '#9ca3af', marginTop: 6, lineHeight: 1.45 }}>
                      {cfg.description}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="btn-continue-caps"
          onClick={() => navigate('/login', { state: { role: selected } })}
        >
          CONTINUE
        </button>
      </div>
    </VlmBackground>
  );
}
