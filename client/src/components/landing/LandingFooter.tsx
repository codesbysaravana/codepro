import { Link } from "react-router-dom";
import Logo from "../Logo";

const links: [string, string][] = [
  ["Product", "/"],
  ["Docs", "/docs"],
  ["API", "/docs"],
  ["GitHub", "#"],
  ["Discord", "/community"],
  ["Contact", "#"],
];

export default function LandingFooter() {
  return (
    <footer className="w-full bg-ink text-background mt-auto overflow-hidden">
      <div className="max-w-container-max mx-auto px-lg pt-xl flex flex-col md:flex-row justify-between gap-lg">
        <div className="flex flex-col gap-md"><Logo size={44} variant="dark" /><p className="font-serif-display text-[32px] md:text-[44px] leading-[1.05] max-w-md">
          Write it. <span className="text-gold-soft italic">Run it.</span> Get the verdict.
        </p></div>
        <nav className="flex flex-wrap md:flex-col gap-x-lg gap-y-sm md:items-end">
          {links.map(([label, to]) => (
            <Link key={label} to={to} className="font-code-md text-[11px] uppercase tracking-[0.28em] text-background/60 hover:text-gold-soft transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="max-w-container-max mx-auto px-lg mt-xl flex justify-between font-code-md text-[10px] uppercase tracking-[0.28em] text-background/40">
        <span>© 2026 CodePro</span>
        <span>Built for performance</span>
      </div>
      <div aria-hidden className="select-none font-serif-display leading-[0.78] tracking-[-0.03em] text-center whitespace-nowrap text-gold text-[30vw] -mb-[0.13em] mt-md">
        CodePro
      </div>
    </footer>
  );
}
