import Image from "next/image";
import type { MenuItem } from "@/data/menuItems";

type Props = {
  item: MenuItem;
};

export default function TranslationCard({ item }: Props) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface/80">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={item.image}
          alt={item.translatedName}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface to-transparent p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Original</p>
          <p className="text-lg font-semibold text-white">{item.originalName}</p>
          <p className="text-sm text-brand">{item.translatedName}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 text-sm text-slate-300">
        <p>{item.description}</p>
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs">
          <div className="flex items-center justify-between text-slate-200">
            <span className="uppercase tracking-[0.3em] text-brand">Origin</span>
            <span>{item.origin}</span>
          </div>
          <div className="flex items-center justify-between text-slate-200">
            <span className="uppercase tracking-[0.3em] text-brand">Flavor</span>
            <span>{item.flavorProfile}</span>
          </div>
          {item.allergens?.length ? (
            <div className="text-slate-200">
              <p className="uppercase tracking-[0.3em] text-brand">Allergens</p>
              <p className="mt-1 text-xs text-slate-300">{item.allergens.join(", ")}</p>
            </div>
          ) : null}
        </div>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
          <span>Tap to expand details</span>
          <span className="rounded-full bg-brand/20 px-3 py-1 text-[11px] text-brand">
            12 insights
          </span>
        </div>
      </div>
      <div className="absolute inset-0 hidden bg-surface/95/0 transition duration-500 group-hover:bg-surface/95/95 sm:block">
        <div className="absolute inset-0 hidden items-center justify-center bg-surface/95/90 p-8 text-sm text-slate-200 transition duration-500 group-hover:flex">
          <div className="space-y-3 text-center">
            <h4 className="text-lg font-semibold text-white">Cultural Notes</h4>
            <p>
              Traditionally enjoyed with friends around street stalls. Pair with chilled barley tea
              or crisp lager for the full experience.
            </p>
            <p className="text-xs text-slate-400">
              Adjust spice level or request vegetarian variation suggestions inside the app.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
