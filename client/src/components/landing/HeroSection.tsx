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
        .from("[data-card]", { y: 60, opacity: 0, scale: 0.97, duration: 1.2 }, "-=1.0");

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
    <section ref={root} className="max-w-container-max mx-auto px-lg pt-28 pb-xl grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
      <div className="flex flex-col gap-lg">
        <div data-fade className="inline-flex items-center gap-sm px-md py-xs rounded-full border border-ink/20 w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink">CodePro Engine v2.0 Live</span>
        </div>
        <h1 className="font-serif-display text-[64px] md:text-[104px] leading-[0.92] tracking-[-0.02em] text-ink">
          <span className="block overflow-hidden pb-1"><span data-line className="block">Build. Compile.</span></span>
          <span className="block overflow-hidden pb-1"><span data-line className="block text-gold italic">Execute.</span></span>
        </h1>
        <p data-fade className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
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
        <div data-fade className="grid grid-cols-3 gap-md pt-xl border-t border-ink/15 mt-md">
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
      <div data-card className="relative w-full rounded-xl border border-outline-variant bg-surface overflow-hidden shadow-2xl min-w-0">
        <div className="h-10 bg-surface-container-high border-b border-outline-variant flex items-center px-md gap-sm">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
          <div className="mx-auto font-code-sm text-code-sm text-on-surface-variant opacity-70">codepro-workspace</div>
        </div>
        <img className="w-full h-auto object-cover" alt="IDE Preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYVimPjQs73nVl7ypkAplgTyBHjkGmh5pMPvc6kkKSkx5MI9X7Dlwv99NzzT4JTPtpnlee8cvKGd8yb0Zrge9Me7vCWA9qhdwDyhQb_YhGLGeKfz5_Lqfg4p6MvE281xFKqjHbM807U76sMDYKSYgnE5YXKITDNGbUiqUgEXq1hmGrKavhIZZl6CV9SN7NMrJvfUOnusGmNUcZ930MaK92aHi6QL3NgYivmpEJLXk9Xg5WE_XsCp_bWx--XdAtG_6dvPp90EiIlQWr" />
      </div>
    </section>
  );
}
