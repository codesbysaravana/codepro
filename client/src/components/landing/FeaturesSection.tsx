import Icon from "../icons/Icon";

export default function FeaturesSection() {
  return (
    <section className="max-w-container-max mx-auto px-lg py-xl border-t border-ink/15">
      <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 mb-lg">The engine / three things</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="group bg-transparent border border-ink/15 rounded-2xl p-lg min-h-[300px] flex flex-col gap-xl hover:bg-ink hover:border-ink transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 group-hover:text-gold-soft transition-colors">01</span>
            <Icon name="speed" size={28} className="text-ink group-hover:text-background transition-colors" />
          </div>
          <div>
            <h3 className="font-serif-display text-[36px] leading-[1.05] text-ink group-hover:text-background mb-sm transition-colors">Fast Cloud Execution</h3>
            <p className="font-body-md text-body-md text-ink/65 group-hover:text-background/70 transition-colors">Compile and run code in milliseconds. Our distributed infrastructure ensures minimal latency regardless of your location.</p>
          </div>
        </div>
        <div className="group bg-transparent border border-ink/15 rounded-2xl p-lg min-h-[300px] flex flex-col gap-xl hover:bg-ink hover:border-ink transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 group-hover:text-gold-soft transition-colors">02</span>
            <Icon name="languages" size={28} className="text-ink group-hover:text-background transition-colors" />
          </div>
          <div>
            <h3 className="font-serif-display text-[36px] leading-[1.05] text-ink group-hover:text-background mb-sm transition-colors">Multi-language Support</h3>
            <p className="font-body-md text-body-md text-ink/65 group-hover:text-background/70 transition-colors">Choose from the languages available in the workspace.</p>
          </div>
        </div>
        <div className="group bg-transparent border border-ink/15 rounded-2xl p-lg min-h-[300px] flex flex-col gap-xl hover:bg-ink hover:border-ink transition-colors duration-300">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 group-hover:text-gold-soft transition-colors">03</span>
            <Icon name="sandbox" size={28} className="text-ink group-hover:text-background transition-colors" />
          </div>
          <div>
            <h3 className="font-serif-display text-[36px] leading-[1.05] text-ink group-hover:text-background mb-sm transition-colors">Secure Sandbox</h3>
            <p className="font-body-md text-body-md text-ink/65 group-hover:text-background/70 transition-colors">Every execution runs in an isolated, secure container preventing memory leaks, malicious code, and resource exhaustion.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
