import type { CSSProperties, ReactNode } from "react";

/* A row of cards looping right to left across the full width of the page,
   on the site's marquee keyframe (the home page's reviews and the city
   pages' rides). The row is laid out four times so the loop never shows a
   gap, even on a very wide screen: only the first set is read out, the rest
   are decoration (`hidden` tells each card which it is). It never stops,
   hovering included. Every card moves at the reviews' speed whatever the
   count: 20 seconds of loop per card (the five reviews' 100s), started 7% of
   the way in so a card is already leaving on the left. The padding above and
   below is room for the cards' shadows. With reduced motion the row stands
   still and scrolls by hand. */
export default function Marquee<T>({
  items,
  itemKey,
  renderItem,
}: {
  items: readonly T[];
  itemKey: (item: T) => string;
  renderItem: (item: T, hidden: boolean) => ReactNode;
}) {
  const seconds = items.length * 20;
  return (
    <div className="-my-[30px] overflow-hidden py-[30px] motion-reduce:overflow-x-auto">
      <div
        className="flex w-max animate-[marquee_var(--marquee-s)_linear_infinite] [animation-delay:var(--marquee-delay)] motion-reduce:animate-none motion-reduce:pl-5"
        style={{ "--marquee-s": `${seconds}s`, "--marquee-delay": `${-Math.round(seconds * 70) / 1000}s` } as CSSProperties}
      >
        {[0, 1, 2, 3].map((set) =>
          items.map((item) => <div key={`${set}-${itemKey(item)}`} className="contents">{renderItem(item, set > 0)}</div>)
        )}
      </div>
    </div>
  );
}
