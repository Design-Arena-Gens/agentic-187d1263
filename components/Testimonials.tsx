const testimonials = [
  {
    quote:
      "I used PlatePal throughout a solo trip in Seoul. It translated hand-written night market menus and even suggested mild options when I flagged my allergies.",
    name: "Amelia Chen",
    role: "Travel Blogger"
  },
  {
    quote:
      "We deployed PlatePal across 52 locations. Our guests love that descriptions feel human, not machine translated, and staff rely on it for quick allergen checks.",
    name: "Marco De Luca",
    role: "Hospitality Director, Eatalia Group"
  },
  {
    quote:
      "My culinary students explore global cuisines without fear. The context bubbles explain history, flavor profiles, and serving traditions in seconds.",
    name: "Chef Nadine Laurent",
    role: "Culinary Institute of Paris"
  }
];

export default function Testimonials() {
  return (
    <section className="border-b border-white/5 bg-surface/80 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-white">Loved by travelers and teams</h2>
          <p className="mt-4 text-sm text-slate-300">
            PlatePal AI supports individuals, families, and hospitality partners in over 32
            countries. Here&apos;s what they&apos;re saying.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="glass-panel h-full rounded-3xl border border-white/10 p-6 text-left text-sm text-slate-300"
            >
              <blockquote className="text-sm text-slate-200">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <figcaption className="mt-6">
                <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                <p className="text-xs text-slate-400">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
