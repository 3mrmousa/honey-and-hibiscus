import { money } from "@/lib/format";
import { site } from "@/content/site";
import { tagLabels, type Dish } from "@/content/menu";
import { cn } from "@/lib/cn";

/** One line of the menu: name, dotted leader, price. */
export function DottedRow({
  dish,
  currency,
  showTags = true,
  className,
}: {
  dish: Dish;
  currency: string;
  showTags?: boolean;
  className?: string;
}) {
  return (
    <li className={cn("py-3.5", className)}>
      <div className="leader">
        <span className="font-display text-[1.12rem] leading-tight">{dish.name}</span>
        {showTags &&
          dish.tags?.map((tag) => (
            <abbr
              key={tag}
              title={tagLabels[tag]}
              className="smallcaps cursor-help border border-ink/25 px-1 py-px text-[0.55rem] tracking-[0.12em] text-ink/55 no-underline"
            >
              {tag}
            </abbr>
          ))}
        <span aria-hidden className="leader-fill" />
        <span className="prices shrink-0 text-[1.02rem]">
          {money(dish.price, currency || site.currency)}
        </span>
      </div>
      <p className="mt-1 max-w-prose font-display text-[0.95rem] italic leading-snug text-ink-soft">
        {dish.description}
      </p>
    </li>
  );
}
