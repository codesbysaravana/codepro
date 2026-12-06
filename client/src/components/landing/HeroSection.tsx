import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  // Entrance: headline lines slide up out of a mask, the rest staggers in,
  // the preview card rises, and the three production totals count up.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from("[data-line]", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from("[data-fade]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.7")
        ;

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const state = { v: 0 };
        gsap.to(state, {
          v: end,
          duration: 1.8,
          delay: 0.6,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = Math.round(state.v).toLocaleString("en-US");
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="max-w-container-max mx-auto px-lg pt-28 pb-xl flex flex-col items-center text-center">
      <div className="flex flex-col items-center gap-lg">
        <div data-fade className="inline-flex items-center gap-sm px-md py-xs rounded-full border border-ink/20 w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink">CodePro Engine v2.0 Live</span>
        </div>
        <h1 className="font-serif-display text-[64px] md:text-[132px] leading-[0.9] tracking-[-0.02em] text-ink">
          <span className="block overflow-hidden pb-1"><span data-line className="block">Build. Compile.</span></span>
          <span className="block overflow-hidden pb-1"><span data-line className="block text-gold italic">Execute.</span></span>
        </h1>
        <p data-fade className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
          The ultimate high-performance cloud IDE. Write code in over many popular languages, compile instantly, and execute in a secure sandbox with zero setup.
        </p>
        <div data-fade className="flex items-center gap-md pt-sm">
          <Link to="/workspace" className="bg-ink text-background px-lg py-md rounded-full font-body-md font-medium hover:bg-gold transition-colors flex items-center gap-sm">
            Start Coding <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <button className="bg-transparent border border-ink/25 text-ink px-lg py-md rounded-full font-body-md hover:border-ink transition-colors flex items-center gap-sm">
            <span className="material-symbols-outlined">play_circle</span> View Demo
          </button>
        </div>
        <div data-fade className="grid grid-cols-3 gap-xl pt-xl border-t border-ink/15 mt-md w-full max-w-3xl">
          <div>
            <div className="font-serif-display text-[48px] leading-none text-ink" data-count="41350">41,350</div>
            <div className="font-code-md text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-2">Judge runs (all time)</div>
          </div>
          <div>
            <div className="font-serif-display text-[48px] leading-none text-ink" data-count="16220">16,220</div>
            <div className="font-code-md text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-2">Submissions (all time)</div>
          </div>
          <div>
            <div className="font-serif-display text-[48px] leading-none text-ink" data-count="814">814</div>
            <div className="font-code-md text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-2">Registered students</div>
          </div>
        </div>
        <p data-fade className="font-label-md text-label-md text-on-surface-variant">
          CodePro runs at St Joseph&apos;s. Production totals as of 19 October 2026.{' '}
          <a href="https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8" target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">View live metrics</a>
        </p>
      </div>
    </section>
  );
}
