import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------------- */
/*  HAND-DRAWN ILLUSTRATIONS                                                  */
/*                                                                            */
/*  Every drawing is plain SVG in this file: no image files, nothing loaded    */
/*  from outside. They are filled with the palette variables from             */
/*  src/app/globals.css, so changing a colour there changes the drawings too.  */
/*  To add one: write a new component, then add it to the ART map at the end.  */
/* ------------------------------------------------------------------------- */

const ink = "var(--color-ink)";
const common = {
  stroke: ink,
  strokeWidth: 6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type ArtProps = { className?: string };

/** A cup of coffee with a face, on a saucer. */
function Cup({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M50 84h100v34a50 50 0 0 1-100 0z" fill="var(--color-cream)" />
        <ellipse cx="100" cy="84" rx="50" ry="13" fill="var(--color-marigold)" />
        <path d="M150 96h12a17 17 0 0 1 0 34h-12" fill="none" />
        <ellipse cx="100" cy="166" rx="62" ry="13" fill="var(--color-butter)" />
        <path d="M86 60c6-8 0-14 0-22M114 60c6-8 0-14 0-22" fill="none" />
        <circle cx="88" cy="112" r="4.5" fill={ink} stroke="none" />
        <circle cx="112" cy="112" r="4.5" fill={ink} stroke="none" />
        <path d="M92 124c5 6 11 6 16 0" fill="none" />
      </g>
    </svg>
  );
}

/** A croissant. */
function Croissant({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path
          d="M30 128c2-42 32-70 70-70s68 28 70 70c0 11-11 15-20 8-13-10-31-16-50-16s-37 6-50 16c-9 7-20 3-20-8z"
          fill="var(--color-marigold)"
        />
        <path d="M62 70c8 16 10 34 8 52M100 60v62M138 70c-8 16-10 34-8 52" fill="none" strokeWidth={5} />
      </g>
    </svg>
  );
}

/** A slice of layer cake with frosting and a cherry. */
function Cake({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <ellipse cx="100" cy="166" rx="66" ry="12" fill="var(--color-butter)" />
        <path d="M56 152V96h88v56z" fill="var(--color-cream)" />
        <path d="M56 122h88" fill="none" strokeWidth={5} />
        <path
          d="M56 96V88a10 10 0 0 1 10-10h68a10 10 0 0 1 10 10v8c-8 12-16 12-22 2-6 12-16 12-22 2-6 12-16 12-22 2-6 12-14 12-22-6z"
          fill="var(--color-pink)"
        />
        <circle cx="100" cy="60" r="11" fill="var(--color-terracotta)" />
        <path d="M100 49c4-8 12-10 17-8" fill="none" strokeWidth={5} />
      </g>
    </svg>
  );
}

/** An iced coffee in a tall glass. */
function Iced({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M68 58h64l-9 104a9 9 0 0 1-9 8h-28a9 9 0 0 1-9-8z" fill="var(--color-cream)" />
        <path d="M74 96h52l-6 66h-40z" fill="var(--color-terracotta)" strokeWidth={5} />
        <path d="M118 26l-8 56" fill="none" />
        <rect x="78" y="106" width="18" height="18" rx="5" fill="var(--color-cream)" strokeWidth={4} />
        <rect x="100" y="124" width="16" height="16" rx="5" fill="var(--color-cream)" strokeWidth={4} />
      </g>
    </svg>
  );
}

/** A stack of pancakes with butter. */
function Pancakes({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <ellipse cx="100" cy="166" rx="70" ry="13" fill="var(--color-butter)" />
        <ellipse cx="100" cy="146" rx="60" ry="18" fill="var(--color-marigold)" />
        <ellipse cx="100" cy="122" rx="58" ry="17" fill="var(--color-marigold)" />
        <ellipse cx="100" cy="98" rx="56" ry="17" fill="var(--color-marigold)" />
        <rect x="86" y="72" width="30" height="20" rx="5" fill="var(--color-cream)" />
        <path d="M44 100c-8 12-4 24 4 26" fill="none" strokeWidth={5} />
      </g>
    </svg>
  );
}

/** A bowl of matcha with steam. */
function Matcha({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M48 104a52 52 0 0 0 104 0z" fill="var(--color-cream)" />
        <ellipse cx="100" cy="104" rx="52" ry="14" fill="var(--color-moss)" />
        <path d="M84 74c6-8 0-14 0-22M116 74c6-8 0-14 0-22" fill="none" strokeWidth={5} />
        <path d="M78 132c14 8 30 8 44 0" fill="none" strokeWidth={5} />
      </g>
    </svg>
  );
}

/** Avocado toast on a plate. */
function Toast({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <g transform="translate(100 102) scale(1.18) translate(-100 -102) rotate(-8 100 110)">
          <path
            d="M40 152v-44c0-23 16-34 52-34s52 11 52 34v44z"
            fill="var(--color-cream)"
            transform="translate(-13,-15)"
          />
          <path d="M40 152v-44c0-23 16-34 52-34s52 11 52 34v44z" fill="var(--color-butter)" />
          <path d="M52 146v-38c0-15 13-24 40-24s40 9 40 24v38z" fill="var(--color-cream)" strokeWidth={4} />
          <path
            d="M60 142c3-15 14-23 32-23s29 8 32 23c-10 5-21 7-32 7s-22-2-32-7z"
            fill="var(--color-moss)"
            strokeWidth={5}
          />
          <circle cx="86" cy="132" r="6" fill="var(--color-cream)" stroke="none" />
          <circle cx="112" cy="134" r="5" fill="var(--color-cream)" stroke="none" />
          <circle cx="100" cy="124" r="3.5" fill="var(--color-terracotta)" stroke="none" />
          <circle cx="120" cy="126" r="3" fill="var(--color-terracotta)" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

/** A potted plant. */
function Plant({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M74 128h52l-8 46a8 8 0 0 1-8 7h-20a8 8 0 0 1-8-7z" fill="var(--color-terracotta)" />
        <path d="M100 128V72" fill="none" />
        <ellipse cx="78" cy="92" rx="20" ry="12" fill="var(--color-moss)" transform="rotate(-28 78 92)" />
        <ellipse cx="124" cy="88" rx="20" ry="12" fill="var(--color-moss)" transform="rotate(26 124 88)" />
        <ellipse cx="86" cy="62" rx="18" ry="11" fill="var(--color-moss)" transform="rotate(-42 86 62)" />
        <ellipse cx="118" cy="58" rx="18" ry="11" fill="var(--color-moss)" transform="rotate(40 118 58)" />
        <ellipse cx="100" cy="48" rx="16" ry="10" fill="var(--color-moss)" />
      </g>
    </svg>
  );
}

/** A cat sitting by the door. */
function Cat({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M136 150c14-6 18-22 12-34" fill="none" />
        <path d="M70 160c-4-46 10-64 30-64s34 18 30 64z" fill="var(--color-blush)" />
        <circle cx="100" cy="76" r="28" fill="var(--color-blush)" />
        <path d="M78 58l-6-20 20 8M122 58l6-20-20 8" fill="var(--color-blush)" />
        <circle cx="90" cy="74" r="4" fill={ink} stroke="none" />
        <circle cx="110" cy="74" r="4" fill={ink} stroke="none" />
        <path d="M100 84l-5 5h10z" fill={ink} stroke="none" />
        <path d="M84 90c-8 2-12 0-16-4M116 90c8 2 12 0 16-4" fill="none" strokeWidth={4} />
      </g>
    </svg>
  );
}

/** The café front, with an awning and a sign. */
function Shop({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M30 66h140v98H30z" fill="var(--color-cream)" />
        <path d="M30 96h140" fill="none" />
        <path d="M36 66c0-8 6-14 14-14h100c8 0 14 6 14 14v14H36z" fill="var(--color-terracotta)" />
        <path d="M52 66h18v14H52zM88 66h18v14H88zM124 66h18v14h-18z" fill="var(--color-marigold)" stroke="none" />
        <path d="M60 116h34v48H60z" fill="var(--color-marigold)" />
        <path d="M108 116h34v30h-34z" fill="var(--color-sky)" />
        <path d="M125 116v30M108 131h34" fill="none" strokeWidth={4} />
        <circle cx="88" cy="140" r="3.5" fill={ink} stroke="none" />
      </g>
    </svg>
  );
}

/** A smiling sun. */
function Sun({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <circle cx="100" cy="100" r="42" fill="var(--color-marigold)" />
        <path
          d="M100 34v-14M100 166v14M34 100H20M166 100h14M54 54L44 44M146 146l10 10M146 54l10-10M54 146l-10 10"
          fill="none"
        />
        <circle cx="88" cy="94" r="4.5" fill={ink} stroke="none" />
        <circle cx="112" cy="94" r="4.5" fill={ink} stroke="none" />
        <path d="M90 110c6 7 14 7 20 0" fill="none" strokeWidth={5} />
      </g>
    </svg>
  );
}

/** A bag of coffee beans. */
function Beans({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common}>
        <path d="M62 54h76v104a10 10 0 0 1-10 10H72a10 10 0 0 1-10-10z" fill="var(--color-moss)" />
        <path d="M62 54l10-14h56l10 14" fill="var(--color-moss)" />
        <rect x="76" y="92" width="48" height="46" rx="10" fill="var(--color-cream)" />
        <ellipse cx="100" cy="115" rx="11" ry="16" fill="var(--color-terracotta)" strokeWidth={4} />
        <path d="M100 101c-5 8 5 16 0 28" fill="none" strokeWidth={4} />
      </g>
    </svg>
  );
}

/** A little four-point sparkle, for the margins. */
function Sparkle({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 6c4 24 20 40 44 44-24 4-40 20-44 44-4-24-20-40-44-44 24-4 40-20 44-44z" fill="var(--color-marigold)" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
}

/** A looping doodle line. */
function Squiggle({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 60" className={className} aria-hidden fill="none">
      <path d="M6 40c14-30 28-30 42 0s28 30 42 0 28-30 42 0 28 30 42 0" stroke={ink} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
}

const ART = {
  cup: Cup,
  croissant: Croissant,
  cake: Cake,
  iced: Iced,
  pancakes: Pancakes,
  matcha: Matcha,
  toast: Toast,
  plant: Plant,
  cat: Cat,
  shop: Shop,
  sun: Sun,
  beans: Beans,
  sparkle: Sparkle,
  squiggle: Squiggle,
} as const;

export type ArtName = keyof typeof ART;

/** Draws one illustration by name. */
export function Art({ name, className }: { name: ArtName; className?: string }) {
  const Drawing = ART[name];
  return <Drawing className={cn(className)} />;
}

/* Which drawing goes with which dish, photo slot or page. Edit freely. */
export const dishArt: Record<string, ArtName> = {
  "Hibiscus cold brew": "iced",
  "Cardamom bun": "croissant",
  "Honey cake": "cake",
};

