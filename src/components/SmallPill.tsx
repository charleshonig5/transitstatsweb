import type { ReactNode } from "react";

/**
 * The site's small pill (Charles, 2026-12-04: "note this smaller pill size
 * for future use in our design system"): a short value in a light orange
 * capsule that hugs its text. The header links' hover pill (100 corners,
 * the light orange #FEF0EB, brand orange text) at a smaller size: the
 * site's 14 on 19 with 12 x 4 insets, 27 tall. Set side by side 8 apart.
 * First used for a ride's distance and time (components/RideCard).
 */
export default function SmallPill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-[100px] bg-[#FEF0EB] px-3 py-1 text-sm leading-[19px] text-brand">
      {children}
    </span>
  );
}
