import type { Metadata } from "next";
import DownloadCTA from "@/components/DownloadCTA";
import FaqBrowser from "@/components/FaqBrowser";
import { faqs } from "@/data/faqs";
import { shareMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "CTA and MBTA Tracker FAQ",
  description:
    "FAQ about Transit Stats, the CTA and MBTA tracker for Chicago and Boston. Ride tracking, live arrivals, battery, privacy, Ventra, CharlieCard and more.",
  alternates: { canonical: "https://www.transitstats.co/faq" },
  ...shareMetadata({
    title: "CTA and MBTA Tracker FAQ | Transit Stats",
    description:
      "FAQ about Transit Stats, the CTA and MBTA tracker for Chicago and Boston. Ride tracking, live arrivals, battery, privacy, Ventra, CharlieCard and more.",
    path: "/faq",
  }),
};


export default function FAQPage() {
  return (
    <div className="rounded-b-[44px] bg-canvas">
      {/* FAQPage structured data for Google rich snippets + AI search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      {/* Breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.transitstats.co" },
              { "@type": "ListItem", position: 2, name: "FAQ" },
            ],
          }),
        }}
      />
      <div className="container flex flex-col gap-16 py-10 md:py-[74px] lg:gap-20 xl:pt-[87px]">
        <div>
          <FaqBrowser
            title={
              <h1 className="text-4xl font-bold leading-[1.2] text-brand md:text-5xl xl:text-6xl xl:leading-[76px]">
                FAQ
              </h1>
            }
            items={faqs.map((faq) => ({
              city: faq.city,
              question: faq.question,
              text: faq.answer,
              answer: faq.answerJsx ?? faq.answer,
            }))}
          />
        </div>

        {/* ── Download CTA ── */}
        <DownloadCTA />
      </div>
    </div>
  );
}
