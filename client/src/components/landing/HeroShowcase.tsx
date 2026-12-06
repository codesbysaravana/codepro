import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Huge IDE window below the hero. It starts tilted back and small, then lifts
// flat and full size as it scrolls into view (scrubbed, so it follows the scroll).
export default function HeroShowcase() {
  const wrap = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        card.current,
        { rotateX: 24, scale: 0.86, y: 120, transformPerspective: 1400, transformOrigin: "50% 0%" },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top 95%", end: "top 20%", scrub: 0.6 },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="px-lg pb-32 -mt-6">
      <div
        ref={card}
        className="mx-auto w-full max-w-[1240px] rounded-2xl border border-ink/15 bg-ink overflow-hidden shadow-[0_60px_120px_-30px_rgba(14,12,9,0.45)]"
      >
        <div className="h-11 bg-[#1b1812] border-b border-white/10 flex items-center px-md gap-sm">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
          <div className="w-3 h-3 rounded-full bg-gold"></div>
          <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
          <div className="mx-auto font-code-md text-[11px] uppercase tracking-[0.25em] text-white/50">codepro-workspace</div>
        </div>
        <img className="w-full h-auto object-cover" alt="IDE Preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYVimPjQs73nVl7ypkAplgTyBHjkGmh5pMPvc6kkKSkx5MI9X7Dlwv99NzzT4JTPtpnlee8cvKGd8yb0Zrge9Me7vCWA9qhdwDyhQb_YhGLGeKfz5_Lqfg4p6MvE281xFKqjHbM807U76sMDYKSYgnE5YXKITDNGbUiqUgEXq1hmGrKavhIZZl6CV9SN7NMrJvfUOnusGmNUcZ930MaK92aHi6QL3NgYivmpEJLXk9Xg5WE_XsCp_bWx--XdAtG_6dvPp90EiIlQWr" />
      </div>
    </section>
  );
}
