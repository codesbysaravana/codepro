type Props = { size?: number; className?: string; variant?: "light" | "dark" };

/** CodePro mark: "Run ring". Ink tile, ivory C ring, gold play triangle. */
export default function Logo({ size = 32, className, variant = "light" }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="CodePro">
      <rect width="64" height="64" rx="15" fill={variant === "dark" ? "#F4EFE2" : "#0E0C09"} />
      <path d="M44 21.5A15.5 15.5 0 1 0 44 42.5" fill="none" stroke={variant === "dark" ? "#0E0C09" : "#F4EFE2"} strokeWidth="7" strokeLinecap="round" />
      <path d="M33.5 24.5v15l13-7.5z" fill={variant === "dark" ? "#D9A93F" : "#B8862B"} stroke={variant === "dark" ? "#D9A93F" : "#B8862B"} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
