import { money } from "@/lib/format";
import { site } from "@/content/site";
import { tagLabels, type Dish } from "@/content/menu";
import { cn } from "@/lib/cn";

/** One line of the menu: name, tags, price chip. */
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
    <li className={cn("flex items-start justify-between gap-4 py-3.5", className)}>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2">
          <span className="display text-[1.12rem] leading-tight text-brown">{dish.name}</span>
          {showTags &&
            dish.tags?.map((tag) => (
              <abbr
                key={tag}
                title={tagLabels[tag]}
                className="cursor-help rounded-full bg-brown/10 px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-brown-soft no-underline"
              >
                {tag}
              </abbr>
            ))}
        </p>
        <p className="mt-1 max-w-prose text-[0.92rem] leading-snug text-brown-soft">{dish.description}</p>
      </div>
      <span className="chip shrink-0">
        {money(dish.price, currency || site.currency)}
      </span>
    </li>
  );
}
