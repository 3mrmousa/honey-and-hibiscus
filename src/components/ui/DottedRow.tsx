import { money } from "@/lib/format";
import { tagLabels, type Dish } from "@/content/menu";

/** One menu line: name, dotted leader, price. Used on the home page and /menu. */
export function DottedRow({ dish, currency }: { dish: Dish; currency: string }) {
  return (
    <li className="group py-3">
      <div className="flex items-baseline gap-3">
        <h3 className="min-w-0 font-display text-lg text-ink transition-colors group-hover:text-terracotta">{dish.name}</h3>
        {dish.tags?.map((tag) => (
          <span
            key={tag}
            title={tagLabels[tag]}
            className="rounded-full border border-ink/20 px-1.5 py-px text-[0.55rem] font-bold uppercase tracking-wider text-ink/60"
          >
            {tag}
          </span>
        ))}
        <span aria-hidden className="rule-dotted mx-1 flex-1 translate-y-[-3px]" />
        <span className="shrink-0 whitespace-nowrap font-display text-lg tabular-nums text-ink">{money(dish.price, currency)}</span>
      </div>
      <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-soft">{dish.description}</p>
    </li>
  );
}
