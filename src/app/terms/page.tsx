import type { Metadata } from "next";
import Link from "next/link";
import { shareMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Transit Stats terms of use, including how the Transit Stats PRO subscription is billed, renewed, and cancelled.",
  alternates: { canonical: "https://www.transitstats.co/terms" },
  ...shareMetadata({
    title: "Terms of Use | Transit Stats",
    description:
      "Transit Stats terms of use, including how the Transit Stats PRO subscription is billed, renewed, and cancelled.",
    path: "/terms",
  }),
};

const linkClass =
  "underline underline-offset-2 transition-opacity duration-200 active:opacity-60";

export default function TermsPage() {
  const body = "text-sm leading-6 text-dark md:text-base md:leading-7";

  return (
    <div className="rounded-b-[44px] bg-white">
      {/* Breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.transitstats.co" },
              { "@type": "ListItem", position: 2, name: "Terms of Use" },
            ],
          }),
        }}
      />
      <div className="container flex flex-col gap-14 py-10 md:gap-20 md:py-[74px]">
        <h1 className="text-4xl font-semibold leading-[1.2] text-brand md:text-5xl">
          Terms of use
        </h1>

        <div className={`flex flex-col gap-10 ${body}`}>
          <section className="flex flex-col gap-4">
            <p>
              <strong>Last updated:</strong> December 3, 2026
            </p>
            <p>
              These Terms of Use (&ldquo;Terms&rdquo;) are an agreement between
              you and Transit Stats LLC (&ldquo;Transit Stats,&rdquo;
              &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). They
              cover the Transit Stats mobile app, this website, and Transit
              Stats PRO (together, the &ldquo;Services&rdquo;). By using the
              Services you agree to these Terms. If you do not agree, please do
              not use the Services.
            </p>
            <p>
              Our{" "}
              <Link href="/privacypolicy" className={linkClass}>
                Privacy Policy
              </Link>{" "}
              explains how we handle your information.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">1. YOUR ACCOUNT</h2>
            <p>
              You need an account to use most of the Services. Keep your sign-in
              details private and tell us at{" "}
              <a href="mailto:transitstatsllc@gmail.com" className={linkClass}>
                transitstatsllc@gmail.com
              </a>{" "}
              if you think someone else has used your account. You can delete
              your account at any time from Profile &gt; Account in the app.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">2. TRANSIT STATS PRO</h2>
            <p>
              Transit Stats PRO unlocks extra features, such as exporting your
              ride data. The core app is free.
            </p>
            <p>
              <strong>Monthly subscription.</strong> In the United States, PRO
              is offered as a subscription for $1.99 (USD) a month, plus any
              tax that applies. You buy it on a secure checkout page that opens
              from the app. Payments are processed by RevenueCat and Stripe on
              our behalf.
            </p>
            <p>
              <strong>Automatic renewal.</strong> Your subscription renews
              automatically each month, and your payment method is charged at
              the start of each new month, until you cancel. You will receive a
              receipt by email for each payment.
            </p>
            <p>
              <strong>Cancelling.</strong> You can cancel at any time in the app
              under Profile &gt; Account &gt; Cancel subscription, or with the
              link in any receipt email. When you cancel, you keep PRO until the
              end of the month you have already paid for, and you will not be
              charged again.
            </p>
            <p>
              <strong>Failed payments.</strong> If a renewal payment fails, we
              may try again for a period of time. If payment still does not go
              through, your subscription ends.
            </p>
            <p>
              <strong>Refunds.</strong> Payments are not refunded, including for
              a partly used month, except where the law requires a refund. If
              you think you were charged by mistake, contact us at{" "}
              <a href="mailto:transitstatsllc@gmail.com" className={linkClass}>
                transitstatsllc@gmail.com
              </a>
              .
            </p>
            <p>
              <strong>Deleting your account.</strong> If you delete your
              account, your subscription is cancelled at the same time and you
              will not be charged again. The current month is not refunded.
            </p>
            <p>
              <strong>Price changes.</strong> We may change the subscription
              price. We will tell you before a new price applies to you, and
              you can cancel before it does.
            </p>
            <p>
              <strong>One-time purchase through Apple.</strong> PRO may also be
              offered as a one-time purchase in the App Store. That purchase is
              made with Apple, and Apple&rsquo;s terms apply to it, including
              its refund rules. It gives you PRO for as long as your account
              exists and does not renew.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">3. USING THE SERVICES</h2>
            <p>
              Use the Services only for lawful, personal purposes. Do not try to
              interfere with the Services, access them in ways we do not offer,
              copy or resell them, or post usernames or photos that are
              offensive or belong to someone else. We may suspend or close an
              account that breaks these Terms.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">4. TRANSIT INFORMATION</h2>
            <p>
              Arrival times, service alerts, distances, fares, and other figures
              in the Services come from transit agencies and our own estimates.
              They may be late, incomplete, or wrong, so please do not rely on
              them for anything important. Transit Stats is independent and is
              not affiliated with or endorsed by the Chicago Transit Authority,
              the Massachusetts Bay Transportation Authority, or any other
              transit agency.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">5. DISCLAIMERS AND LIABILITY</h2>
            <p>
              The Services are provided &ldquo;as is&rdquo; and &ldquo;as
              available,&rdquo; without warranties of any kind, to the extent
              the law allows. To the extent the law allows, Transit Stats is not
              liable for indirect or consequential losses, and our total
              liability to you for any claim about the Services is limited to
              the amount you paid us in the twelve months before the claim.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">6. CHANGES TO THESE TERMS</h2>
            <p>
              We may update these Terms. When we do, we will change the date at
              the top of this page, and for important changes we will let you
              know in the app or by email. Using the Services after a change
              means you accept the new Terms.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">7. GOVERNING LAW</h2>
            <p>
              These Terms are governed by the laws of the State of Illinois,
              without regard to its conflict of laws rules. Nothing in these
              Terms takes away rights you have under the consumer protection
              laws of the place where you live.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold">8. CONTACT US</h2>
            <p>
              Questions about these Terms? Email us at{" "}
              <a href="mailto:transitstatsllc@gmail.com" className={linkClass}>
                transitstatsllc@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
