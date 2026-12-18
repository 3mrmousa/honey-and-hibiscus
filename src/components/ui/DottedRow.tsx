import { money } from "@/lib/format";
import { tagLabels, type Dish } from "@/content/menu";

/** One menu line: name, dotted leader, price. */
export function DottedRow({ dish, currency, showTags = true }: { dish: Dish; currency: string; showTags?: boolean }) {
  return (
    <li className="group py-3">
      <div className="flex items-baseline gap-3">
        <h3 className="min-w-0 font-display text-lg font-semibold text-ink transition-colors group-hover:text-terracotta">
          {dish.name}
        </h3>
        {showTags &&
          dish.tags?.map((tag) => (
          <span
            key={tag}
            title={tagLabels[tag]}
            className="rounded-full border-2 border-ink bg-butter px-2 py-px text-[0.55rem] font-bold uppercase tracking-wider text-ink"
          >
            {tag}
          </span>
        ))}
        <span aria-hidden className="rule-dotted mx-1 flex-1 translate-y-[-4px]" />
        <span className="shrink-0 whitespace-nowrap font-display text-lg font-bold tabular-nums text-ink">
          {money(dish.price, currency)}
        </span>
      </div>
      <p className="mt-1 max-w-prose text-sm font-semibold leading-relaxed text-ink-soft">{dish.description}</p>
    </li>
  );
}
