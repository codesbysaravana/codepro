import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Code-built workspace preview (crisp at any size). When it scrolls into view
// the solution types itself, Run is pressed, the job moves queue -> judge,
// and a serif "Accepted" stamp lands. It is a sample run, not live data.
const CODE: [string, string][] = [
  ["kw", "def"], ["fn", " two_sum"], ["p", "(nums, target):\n"],
  ["p", "    seen = {}\n"],
  ["kw", "    for"], ["p", " i, n "], ["kw", "in"], ["fn", " enumerate"], ["p", "(nums):\n"],
  ["p", "        need = target - n\n"],
  ["kw", "        if"], ["p", " need "], ["kw", "in"], ["p", " seen:\n"],
  ["kw", "            return"], ["p", " [seen[need], i]\n"],
  ["p", "        seen[n] = i\n"],
];
const COLORS: Record<string, string> = { kw: "#E8B64C", fn: "#8FC7FF", p: "#EDE6D3" };

export default function WorkspaceWindow() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>("[data-ch]");
      if (reduce) return; // leave the finished state visible
      gsap.set(chars, { opacity: 0 });
      gsap.set("[data-stage]", { opacity: 0.25 });
      gsap.set("[data-stamp]", { opacity: 0, scale: 2.4, rotate: -14 });
      gsap.set("[data-case]", { opacity: 0, x: -10 });
      const tl = gsap.timeline({
        paused: true,
        scrollTrigger: { trigger: root.current, start: "top 55%", once: true, onEnter: () => tl.play() },
      });
      tl.to(chars, { opacity: 1, duration: 0.01, stagger: 0.018 })
        .to("[data-run]", { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, "+=0.3")
        .to("[data-stage='queue']", { opacity: 1, duration: 0.3 })
        .to("[data-stage='judge']", { opacity: 1, duration: 0.3 }, "+=0.5")
        .to("[data-case]", { opacity: 1, x: 0, duration: 0.35, stagger: 0.25 }, "+=0.2")
        .to("[data-stamp]", { opacity: 1, scale: 1, rotate: -6, duration: 0.5, ease: "back.out(2.2)" }, "+=0.1");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-12 text-left font-code-md text-[13px] leading-[22px] text-[#EDE6D3] bg-ink">
      {/* Problem */}
      <div className="col-span-12 md:col-span-4 p-6 border-b md:border-b-0 md:border-r border-white/10">
        <div className="font-code-md text-[10px] uppercase tracking-[0.25em] text-white/40 mb-4">Problem 001 / Easy</div>
        <h3 className="font-serif-display text-[40px] leading-none text-white mb-4">Two Sum</h3>
        <p className="font-body-md text-[14px] leading-6 text-white/70 mb-5">
          Given an array of integers and a target, return the indices of the two numbers that add up to the target.
        </p>
        <div className="rounded-lg bg-white/5 border border-white/10 p-4 text-[12px] leading-5">
          <div className="text-white/40">input</div>
          <div>nums = [2, 7, 11, 15], target = 9</div>
          <div className="text-white/40 mt-2">output</div>
          <div className="text-gold">[0, 1]</div>
        </div>
      </div>
      {/* Editor */}
      <div className="col-span-12 md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
        <div className="flex items-center justify-between h-10 px-5 border-b border-white/10 text-[10px] uppercase tracking-[0.25em] text-white/40">
          <span>solution.py</span>
          <span data-run className="px-3 py-1 rounded-full bg-gold text-ink tracking-[0.2em]">Run</span>
        </div>
        <pre className="p-5 whitespace-pre min-h-[300px] overflow-hidden">
          {CODE.map(([k, t], i) =>
            t.split("").map((c, j) => (
              <span key={i + "-" + j} data-ch style={{ color: COLORS[k] }}>{c}</span>
            ))
          )}
        </pre>
      </div>
      {/* Pipeline + verdict */}
      <div className="col-span-12 md:col-span-3 p-6 flex flex-col gap-4 relative">
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/40">Pipeline</div>
        {[["queue", "01 Queued"], ["judge", "02 Judge0 worker"]].map(([k, label]) => (
          <div key={k} data-stage={k} className="flex items-center gap-3 text-[12px] uppercase tracking-[0.18em]">
            <span className="w-2 h-2 rounded-full bg-gold" /> {label}
          </div>
        ))}
        <div className="mt-2 flex flex-col gap-2">
          {["case 1", "case 2"].map((c) => (
            <div key={c} data-case className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 px-3 py-2 text-[12px]">
              <span className="text-white/70">{c}</span>
              <span className="text-[#6FE3A1]">passed</span>
            </div>
          ))}
        </div>
        <div data-stamp className="mt-auto self-start font-serif-display italic text-[44px] leading-none text-gold border-2 border-gold rounded-md px-4 py-2 origin-center">
          Accepted
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-white/30">Sample run</div>
      </div>
    </div>
  );
}
