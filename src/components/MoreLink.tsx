import Image from "next/image";
import Link from "next/link";

/** "View all resources" and the like: the Resources cards' link line (brand
    text and the chevron in its tinted circle), on its own. */
export default function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-3.5 text-sm text-brand transition-transform duration-200 active:scale-[0.98] md:text-base xl:text-xl xl:leading-[27px]"
    >
      {children}
      <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#FEF0EB] transition-transform duration-200 group-hover:translate-x-1">
        <Image
          src="/images/resources/chevron.svg"
          alt=""
          width={16}
          height={16}
          aria-hidden="true"
          className="translate-x-px"
          unoptimized
        />
      </span>
    </Link>
  );
}
