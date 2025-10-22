"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 hero-gradient opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-20 md:grid-cols-2 md:pb-24 md:pt-24">
        <div className="flex flex-col justify-center gap-6">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200"
          >
            AI-powered dining companion
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-semibold leading-tight text-white sm:text-5xl"
          >
            Understand every menu, anywhere in the world.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-slate-200 md:text-lg"
          >
            PlatePal AI blends instant visual translation with cultural insights and allergen
            awareness so you can order confidently at any restaurant. Snap a photo or upload a menu
            to get clear explanations in seconds.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#demo"
              className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand/accent"
            >
              Try a Demo
            </a>
            <a
              href="#features"
              className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40"
            >
              Explore Features
            </a>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="grid grid-cols-2 gap-6 text-sm text-slate-200 sm:grid-cols-3"
          >
            <div>
              <dt className="uppercase tracking-[0.2em] text-xs text-slate-400">Visual Translate</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">0.8s</dd>
              <p className="text-xs text-slate-400">Average recognition speed</p>
            </div>
            <div>
              <dt className="uppercase tracking-[0.2em] text-xs text-slate-400">Dish Library</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">40k+</dd>
              <p className="text-xs text-slate-400">Curated culinary profiles</p>
            </div>
            <div>
              <dt className="uppercase tracking-[0.2em] text-xs text-slate-400">Allergen Watch</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">24</dd>
              <p className="text-xs text-slate-400">Tracked allergens across cuisines</p>
            </div>
          </motion.dl>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center"
        >
          <div className="glass-panel relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-brand/10">
            <div className="absolute inset-x-12 top-0 z-10 h-12 rounded-b-full bg-brand/40 blur-3xl" />
            <div className="relative bg-white/5 px-6 pb-6 pt-8">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold uppercase tracking-[0.3em] text-brand">
                  Live preview
                </span>
                <span>Lisbon Bistro</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-surface/90 p-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border border-white/5">
                    <Image
                      src="https://images.unsplash.com/photo-1521389508051-d7ffb5dc8bb0?auto=format&fit=crop&w=400&q=80"
                      alt="Menu preview"
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">Pastel de Nata</p>
                    <p className="text-xs text-slate-300">Portuguese Custard Tart</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300">
                  Flaky pastry shells filled with velvety vanilla custard, baked at high heat for a
                  caramelized finish.
                </p>
                <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Allergens: Egg, Dairy, Gluten</span>
                  <span>Ready in 3 min</span>
                </div>
              </div>
            </div>
            <div className="space-y-4 bg-surface/80 px-6 pb-6 pt-4 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/20 text-brand">
                  ✓
                </span>
                <div>
                  <p className="text-white">Instant allergen alerts</p>
                  <p>Customizable preferences sync across trips.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand/20 text-brand">
                  ♨
                </span>
                <div>
                  <p className="text-white">Cultural context</p>
                  <p>Understand preparation styles and dining etiquette.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
