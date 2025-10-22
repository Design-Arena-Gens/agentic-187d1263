"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Visual Lens",
    description:
      "Point, snap, or upload menus. Advanced OCR detects layout, fonts, and handwritten notes with travel-ready accuracy.",
    icon: "📷"
  },
  {
    title: "Culinary Intelligence",
    description:
      "Each translation is layered with origin stories, ingredient breakdowns, and preparation insights sourced from culinary experts.",
    icon: "🍽️"
  },
  {
    title: "Allergen Guardian",
    description:
      "Automatic detection across 24 allergens with customizable dietary profiles and real-time safety alerts.",
    icon: "🛡️"
  }
];

export default function FeatureHighlights() {
  return (
    <section id="features" className="border-b border-white/5 bg-surface/60 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-white">Crafted for curious travelers</h2>
          <p className="mt-4 text-base text-slate-300">
            PlatePal AI blends state-of-the-art language models with culinary databases to deliver
            explanations that feel local, personal, and trustworthy.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.4 }}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-6 shadow-lg shadow-brand/10"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="text-sm text-slate-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
