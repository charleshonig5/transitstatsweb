import Image from "next/image";
import Link from "next/link";

/**
 * One article card from the Resources grid: the cover photo, the title, a
 * three-line description and "View article" with its chevron. Resources and
 * the city pages show the same card. `hidden` takes it out of view while
 * keeping it in the HTML (the Resources filters).
 */
export default function ResourceCard({
  slug,
  title,
  description,
  imageAlt,
  hidden = false,
  linkLabel = "View article",
  heading = "h2",
}: {
  slug: string;
  title: string;
  description: string;
  imageAlt: string;
  hidden?: boolean;
  linkLabel?: string;
  /** h3 where the cards sit under a section heading (the city pages). */
  heading?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/${slug}`}
      className={`group flex-col gap-6 transition-transform duration-200 active:scale-[0.98] xl:gap-[34px] ${
        hidden ? "hidden" : "flex"
      }`}
    >
      <CardPhoto src={`/images/articles/${slug}.png`} alt={imageAlt} />
      <CardText title={title} description={description} linkLabel={linkLabel} heading={heading} />
    </Link>
  );
}

/** The card's photo: 364 x 245 at desktop (`aspect` for another frame), 34
    corners, the site's card shadow. */
export function CardPhoto({
  src,
  alt,
  position = "",
  sizes = "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 364px",
  aspect = "aspect-[364/245]",
}: {
  src: string;
  alt: string;
  position?: string;
  sizes?: string;
  aspect?: string;
}) {
  return (
    <div className={`relative ${aspect} w-full overflow-hidden rounded-[34px] bg-dark/5 shadow-[0_0_30px_rgba(0,0,0,0.08)]`}>
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none ${position}`}
        sizes={sizes}
      />
    </div>
  );
}

/** The card's title, description and link line. */
export function CardText({
  title,
  description,
  linkLabel,
  heading: Heading = "h2",
}: {
  title: string;
  description: string;
  linkLabel: string;
  heading?: "h2" | "h3";
}) {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-3.5">
        <Heading className="text-xl font-bold leading-[27px] text-dark transition-colors duration-200 group-hover:text-brand md:text-[26px] md:leading-[35px] xl:min-h-[70px]">
          {title}
        </Heading>
        <p className="line-clamp-3 text-sm leading-6 text-dark md:text-base md:leading-7 xl:text-xl xl:leading-[27px]">
          {description}
        </p>
      </div>
      <span className="mt-auto flex items-center gap-3.5 text-sm text-brand md:text-base xl:text-xl xl:leading-[27px]">
        {linkLabel}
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
      </span>
    </div>
  );
}
