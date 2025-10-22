export default function CTASection() {
  return (
    <section className="border-b border-white/5 bg-gradient-to-r from-brand/20 via-surface to-brand/10 py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 text-center md:flex-row md:items-center md:text-left">
        <div className="flex-1 space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-brand">Get started</p>
          <h2 className="text-3xl font-semibold text-white">
            Translate your next menu with PlatePal AI
          </h2>
          <p className="text-sm text-slate-300">
            Join thousands of food lovers exploring new cuisines with confidence. Start a free trial
            or request a custom plan for your hospitality team.
          </p>
        </div>
        <div className="flex flex-1 flex-col items-center justify-end gap-4 md:flex-row">
          <a
            href="#demo"
            className="w-full rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white shadow-glow transition hover:bg-brand/accent md:w-auto"
          >
            Try PlatePal AI
          </a>
          <a
            href="mailto:hello@platepal.ai"
            className="w-full rounded-full border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/40 md:w-auto"
          >
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  );
}
