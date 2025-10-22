"use client";

import { motion } from "framer-motion";
import TranslationCard from "@/components/TranslationCard";
import { sampleMenuItems } from "@/data/menuItems";

export default function TranslationShowcase() {
  return (
    <section
      id="translate"
      className="border-b border-white/5 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.18),_transparent_60%)] py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 text-center sm:text-left">
          <span className="text-xs uppercase tracking-[0.3em] text-brand">AI results</span>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold text-white">Rich translations at a glance</h2>
            <p className="max-w-xl text-sm text-slate-300">
              Tap on any dish to explore ingredient breakdowns, flavor journeys, and suggestions.
              Swipe to save favorites or share with travel companions.
            </p>
          </div>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12
              }
            }
          }}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {sampleMenuItems.map((item) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <TranslationCard item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
