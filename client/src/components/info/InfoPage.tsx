import type { ReactNode } from "react";
import MainLayout from "../layout/MainLayout";

export function InfoPage({ eyebrow, title, accent, lede, children }: { eyebrow: string; title: string; accent: string; lede: string; children: ReactNode }) {
  return (
    <MainLayout>
      <header className="max-w-container-max mx-auto w-full px-lg pt-xl pb-lg">
        <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 mb-md">{eyebrow}</div>
        <h1 className="font-serif-display text-[56px] md:text-[88px] leading-[0.98] tracking-tight text-ink">
          {title} <span className="italic text-gold">{accent}</span>
        </h1>
        <p className="font-body-md text-body-md text-ink/65 max-w-2xl mt-md">{lede}</p>
      </header>
      <div className="max-w-container-max mx-auto w-full px-lg pb-xl">{children}</div>
    </MainLayout>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">{children}</div>;
}

export function Code({ children }: { children: string }) {
  return (
    <pre className="bg-ink text-background/90 rounded-xl p-md overflow-x-auto font-code-md text-[12.5px] leading-relaxed my-md">
      <code>{children}</code>
    </pre>
  );
}

export function Card({ n, title, children, dark }: { n?: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`rounded-2xl p-lg border flex flex-col gap-sm ${dark ? "bg-ink border-ink text-background" : "border-ink/15 text-ink"}`}>
      {n && <span className={`font-code-md text-[11px] uppercase tracking-[0.28em] ${dark ? "text-gold-soft" : "text-ink/50"}`}>{n}</span>}
      <h3 className="font-serif-display text-[30px] leading-[1.05]">{title}</h3>
      <div className={`font-body-md text-body-md ${dark ? "text-background/70" : "text-ink/65"}`}>{children}</div>
    </div>
  );
}
