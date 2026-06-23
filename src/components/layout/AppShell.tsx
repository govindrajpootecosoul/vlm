import type { ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="app-shell fade-page">{children}</div>;
}

export function VlmBackground({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`vlm-bg ${className}`}>
      <div className="vlm-bg-content safe-area">{children}</div>
    </div>
  );
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="dashboard-bg safe-area">{children}</div>;
}
