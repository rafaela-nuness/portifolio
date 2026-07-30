"use client";

interface DeskObjectProps {
  variant: "spark" | "notebook" | "code-screen" | "project-card" | "study-notes" | "warm-ember";
  className?: string;
}

export default function DeskObject({ variant, className = "" }: DeskObjectProps) {
  return (
    <svg viewBox="0 0 160 160" className={className} width="100%" height="100%">
      {variant === "spark" && (
        <g>
          <circle cx="80" cy="80" r="10" fill="var(--color-gold)" opacity="0.9" />
          <circle cx="80" cy="80" r="26" fill="none" stroke="var(--color-gold)" strokeWidth="0.6" opacity="0.4" />
          <line x1="80" y1="30" x2="80" y2="46" stroke="var(--color-gold)" strokeWidth="1" opacity="0.5" />
          <line x1="80" y1="114" x2="80" y2="130" stroke="var(--color-gold)" strokeWidth="1" opacity="0.5" />
          <line x1="30" y1="80" x2="46" y2="80" stroke="var(--color-gold)" strokeWidth="1" opacity="0.5" />
          <line x1="114" y1="80" x2="130" y2="80" stroke="var(--color-gold)" strokeWidth="1" opacity="0.5" />
        </g>
      )}

      {variant === "notebook" && (
        <g transform="rotate(-5 80 80)">
          <rect x="30" y="45" width="100" height="72" rx="3" fill="var(--color-paper)" opacity="0.92" />
          <line x1="80" y1="45" x2="80" y2="117" stroke="var(--color-dust)" strokeWidth="0.5" opacity="0.5" />
          <line x1="44" y1="65" x2="72" y2="65" stroke="var(--color-dust)" strokeWidth="0.6" />
          <line x1="44" y1="76" x2="72" y2="76" stroke="var(--color-dust)" strokeWidth="0.6" />
          <line x1="44" y1="87" x2="66" y2="87" stroke="var(--color-dust)" strokeWidth="0.6" />
          <line x1="90" y1="65" x2="116" y2="65" stroke="var(--color-ember)" strokeWidth="0.6" opacity="0.7" />
          <line x1="90" y1="76" x2="110" y2="76" stroke="var(--color-dust)" strokeWidth="0.6" />
        </g>
      )}

      {variant === "code-screen" && (
        <g>
          <rect x="25" y="35" width="110" height="72" rx="4" fill="var(--color-canvas)" stroke="var(--color-gold)" strokeWidth="0.6" opacity="0.9" />
          <rect x="38" y="52" width="48" height="4" fill="var(--color-ember)" />
          <rect x="38" y="63" width="68" height="4" fill="var(--color-ember)" opacity="0.7" />
          <rect x="38" y="74" width="34" height="4" fill="var(--color-ember)" opacity="0.5" />
          <rect x="38" y="85" width="56" height="4" fill="var(--color-ember)" opacity="0.35" />
          <path d="M45,120 L115,120 L124,132 L36,132 Z" fill="var(--color-canvas)" opacity="0.8" />
        </g>
      )}

      {variant === "project-card" && (
        <g transform="rotate(4 80 80)">
          <rect x="30" y="30" width="100" height="110" rx="3" fill="var(--color-paper)" opacity="0.92" />
          <rect x="42" y="42" width="76" height="60" rx="2" fill="var(--color-teal)" opacity="0.35" />
          <line x1="42" y1="114" x2="98" y2="114" stroke="var(--color-dust)" strokeWidth="0.6" />
          <line x1="42" y1="124" x2="80" y2="124" stroke="var(--color-dust)" strokeWidth="0.5" opacity="0.6" />
        </g>
      )}

      {variant === "study-notes" && (
        <g>
          <rect x="35" y="40" width="52" height="52" rx="2" fill="var(--color-paper)" opacity="0.85" transform="rotate(-6 61 66)" />
          <rect x="75" y="65" width="48" height="48" rx="2" fill="var(--color-gold)" opacity="0.25" transform="rotate(5 99 89)" />
          <line x1="45" y1="55" x2="75" y2="55" stroke="var(--color-dust)" strokeWidth="0.5" transform="rotate(-6 61 66)" />
          <line x1="45" y1="65" x2="70" y2="65" stroke="var(--color-dust)" strokeWidth="0.5" transform="rotate(-6 61 66)" />
        </g>
      )}

      {variant === "warm-ember" && (
        <g>
          <circle cx="80" cy="80" r="34" fill="var(--color-ember)" opacity="0.14" />
          <circle cx="80" cy="80" r="16" fill="var(--color-gold)" opacity="0.22" />
          <circle cx="80" cy="80" r="5" fill="var(--color-gold)" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}