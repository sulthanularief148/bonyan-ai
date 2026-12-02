export function BonyanLogo({
  size = 30,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="bnGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9A56C" />
          <stop offset="1" stopColor="#8A6A3B" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="20" height="20" fill="none" stroke="url(#bnGold)" strokeWidth="1.8" />
      <rect x="8" y="8" width="20" height="20" fill="none" stroke="url(#bnGold)" strokeWidth="1.8" transform="rotate(45 18 18)" />
      <rect x="14" y="14" width="8" height="8" fill="#0F1B2D" />
    </svg>
  );
}
