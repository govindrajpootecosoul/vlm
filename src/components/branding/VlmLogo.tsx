export function VlmLogo({ size = 'large' }: { size?: 'large' | 'small' }) {
  const isSmall = size === 'small';
  return (
    <div className="logo-wrap">
      <div className={`logo-vlm ${isSmall ? 'small' : ''}`}>
        <span className="logo-cap">🎓</span>
        VLM
      </div>
      <div className="logo-academy">ACADEMY</div>
    </div>
  );
}

export function DottedLoader() {
  return (
    <div className="dotted-loader" aria-label="Loading">
      <svg viewBox="0 0 36 36" width="36" height="36">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i / 8) * 2 * Math.PI - Math.PI / 2;
          const x = 18 + 14 * Math.cos(angle);
          const y = 18 + 14 * Math.sin(angle);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill="#fbbf24"
              opacity={0.25 + (i / 8) * 0.75}
            />
          );
        })}
      </svg>
    </div>
  );
}
