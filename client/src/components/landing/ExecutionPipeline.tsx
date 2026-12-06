import Icon from "../icons/Icon";

export default function ExecutionPipeline() {
  return (
    <section className="py-xl border-t border-ink/15">
      <div className="max-w-container-max mx-auto px-lg">
        <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 mb-lg">The pipeline / five steps</div>
        <div className="flex flex-col md:flex-row md:items-center gap-md md:gap-0">
          <div className="flex-1 bg-transparent border border-ink/15 rounded-2xl p-md flex flex-col gap-md hover:border-gold transition-colors">
            <div className="flex items-center justify-between"><span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">01</span><Icon name="code" size={26} className="text-ink" /></div>
            <div><div className="font-serif-display text-[28px] leading-none text-ink mb-xs">Write Code</div><div className="font-body-md text-[13px] text-ink/60">Python, Java, C++ and more</div></div>
          </div>
          <div className="hidden md:block w-6 h-px bg-gold/60 shrink-0" />
          <div className="flex-1 bg-transparent border border-ink/15 rounded-2xl p-md flex flex-col gap-md hover:border-gold transition-colors">
            <div className="flex items-center justify-between"><span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">02</span><Icon name="compile" size={26} className="text-ink" /></div>
            <div><div className="font-serif-display text-[28px] leading-none text-ink mb-xs">Compile</div><div className="font-body-md text-[13px] text-ink/60">Source goes to the queue</div></div>
          </div>
          <div className="hidden md:block w-6 h-px bg-gold/60 shrink-0" />
          <div className="flex-1 bg-transparent border border-ink/15 rounded-2xl p-md flex flex-col gap-md hover:border-gold transition-colors">
            <div className="flex items-center justify-between"><span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">03</span><Icon name="run" size={26} className="text-ink" /></div>
            <div><div className="font-serif-display text-[28px] leading-none text-ink mb-xs">Execute</div><div className="font-body-md text-[13px] text-ink/60">Judge0 worker picks it up</div></div>
          </div>
          <div className="hidden md:block w-6 h-px bg-gold/60 shrink-0" />
          <div className="flex-1 bg-transparent border border-ink/15 rounded-2xl p-md flex flex-col gap-md hover:border-gold transition-colors">
            <div className="flex items-center justify-between"><span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">04</span><Icon name="tests" size={26} className="text-ink" /></div>
            <div><div className="font-serif-display text-[28px] leading-none text-ink mb-xs">Test Cases</div><div className="font-body-md text-[13px] text-ink/60">Every case checked</div></div>
          </div>
          <div className="hidden md:block w-6 h-px bg-gold/60 shrink-0" />
          <div className="flex-1 bg-transparent border border-ink/15 rounded-2xl p-md flex flex-col gap-md hover:border-gold transition-colors">
            <div className="flex items-center justify-between"><span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50">05</span><Icon name="accepted" size={26} className="text-ink" /></div>
            <div><div className="font-serif-display text-[28px] leading-none text-ink mb-xs">Instant Results</div><div className="font-body-md text-[13px] text-ink/60">The verdict, per case</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
