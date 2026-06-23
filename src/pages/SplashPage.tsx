import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DottedLoader, VlmLogo } from '../components/branding/VlmLogo';
import { VlmBackground } from '../components/layout/AppShell';

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/roles', { replace: true }), 3000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <VlmBackground>
      <div className="page" style={{ justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <div style={{ flex: 3, display: 'flex', alignItems: 'center' }}>
          <VlmLogo />
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <DottedLoader />
          <p className="text-muted" style={{ marginTop: 16, fontSize: 13 }}>
            Preparing your dashboard...
          </p>
        </div>
      </div>
    </VlmBackground>
  );
}
