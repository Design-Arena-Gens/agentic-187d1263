const faqs = [
  {
    question: "Does PlatePal AI work offline?",
    answer:
      "Yes. Capture menus offline and we queue translations for the moment you reconnect. Essential allergen lookups remain available through cached data."
  },
  {
    question: "Can I tailor translations to my dietary needs?",
    answer:
      "Create a dietary profile for preferences like vegetarian, halal, or low-sodium. PlatePal AI highlights suitable dishes and suggests alternatives automatically."
  },
  {
    question: "How secure are my menu uploads?",
    answer:
      "Images are encrypted end-to-end, processed within seconds, and automatically deleted after translation delivery. We never store personal data."
  },
  {
    question: "Do you offer business integrations?",
    answer:
      "Yes. Hospitality teams can sync menus directly from POS systems, translate into 40+ languages, and embed guides into QR ordering flows."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-white/5 bg-surface/75 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-white">Questions, answered</h2>
        </div>
        <dl className="mt-10 grid gap-4 text-left">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="glass-panel rounded-2xl border border-white/10 px-6 py-5 text-sm text-slate-200"
            >
              <dt className="text-base font-semibold text-white">{faq.question}</dt>
              <dd className="mt-2 text-sm text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
