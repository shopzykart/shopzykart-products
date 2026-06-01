"use client";

interface ScoreGaugeProps {
  label: string;
  score: number;
  maxScore?: number;
}

export function ScoreGauge({ label, score, maxScore = 100 }: ScoreGaugeProps) {
  const pct = Math.min(100, Math.max(0, (score / maxScore) * 100));
  const color =
    pct >= 70 ? "#22c55e" : pct >= 40 ? "#eab308" : "#ef4444";
  const r = 36;
  const circ = 2 * Math.PI * r;
  const strokeDash = (pct / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted-foreground/20"
        />
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={`${strokeDash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 48 48)"
          style={{ transition: "stroke-dasharray 0.6s ease" }}
        />
        <text
          x="48"
          y="52"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
          fill={color}
        >
          {Math.round(score)}
        </text>
      </svg>
      <span className="text-xs font-medium text-muted-foreground text-center">
        {label}
      </span>
    </div>
  );
}
