import type { ReactNode } from "react";

export type IconName =
  | "code" | "compile" | "run" | "queue" | "judge" | "tests"
  | "accepted" | "sandbox" | "languages" | "speed";

const GOLD = "var(--cp-icon-accent, #B8862B)";

/** CodePro icon set. 24px grid, 1.75 round stroke, one gold accent per icon. */
const ICONS: Record<IconName, ReactNode> = {
  code: (<><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /><path d="M13.5 5l-3 14" stroke={GOLD} /></>),
  compile: (<><rect x="3" y="4" width="18" height="16" rx="4.5" /><path d="M7.5 10l3 2.5-3 2.5" /><path d="M13 15.5h3.5" stroke={GOLD} /></>),
  run: (<><path d="M18 6.5A8.5 8.5 0 1 0 18 17.5" /><path d="M11 9v6l5-3z" fill={GOLD} stroke={GOLD} strokeWidth="1.2" /></>),
  queue: (<><rect x="4" y="4" width="16" height="4" rx="2" fill={GOLD} stroke={GOLD} /><rect x="4" y="10" width="16" height="4" rx="2" /><rect x="4" y="16" width="10" height="4" rx="2" /></>),
  judge: (<><path d="M12 4v16M7 20h10" /><path d="M5 7.5h14" stroke={GOLD} /><path d="M5 7.5l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7.5l-2.5 6a2.5 2.5 0 0 0 5 0z" /></>),
  tests: (<><rect x="4" y="3" width="16" height="18" rx="4.5" /><path d="M8 8.5l1.3 1.3 2.2-2.6" stroke={GOLD} /><path d="M14.5 8.5H17M14.5 15H17" /><path d="M8 15l1.3 1.3 2.2-2.6" stroke={GOLD} /></>),
  accepted: (<><circle cx="12" cy="12" r="8.5" /><path d="M8.3 12.2l2.5 2.5 5-5.4" stroke={GOLD} strokeWidth="2" /></>),
  sandbox: (<><rect x="3" y="3" width="18" height="18" rx="5.5" strokeDasharray="3 3" /><rect x="9" y="9" width="6" height="6" rx="1.8" fill={GOLD} stroke={GOLD} /></>),
  languages: (<><path d="M9 4C6.5 4 6 5.2 6 7v2c0 1.5-1 2.5-2.5 3C5 12.5 6 13.5 6 15v2c0 1.8.5 3 3 3M15 4c2.5 0 3 1.2 3 3v2c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v2c0 1.8-.5 3-3 3" /><circle cx="12" cy="12" r="1.6" fill={GOLD} stroke={GOLD} /></>),
  speed: (<path d="M13 3L5 13.5h6L10 21l9-11h-6.5z" stroke={GOLD} fill="none" />),
};

export default function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
