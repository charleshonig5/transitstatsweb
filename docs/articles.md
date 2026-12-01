# Resource articles

How the articles under `/[slug]` are built, so new ones and refreshes stay
consistent. The existing articles in `src/data/articles/` are the reference
implementation.

## Adding an article

1. **Content** - `src/data/articles/<slug>.tsx`, a component returning the
   article body. Use only the shared pieces the other articles use:
   `StatGrid` (four stat tiles), `HorizontalBarChart` (top-N lists, full
   counts like `2,664,003`, a `valueSuffix` only for `%`/`K`/`M` series),
   `DonutChart` (train vs. bus), plain `<h2>`/`<h3>`/`<p>`/`<ul>`/`<ol>`
   styled by `.prose` in `globals.css`. No new components or styles.
2. **Register it** - import it in `src/app/[slug]/page.tsx` and add it to
   `articleContent`.
3. **Metadata** - add an entry to `src/data/posts.ts` (newest first):
   `title` (sentence case, under ~45 characters so it fits with
   " | Transit Stats"), `description` (140-155 characters, the answer and
   the main search phrase), `imageAlt` (describes what is actually in the
   photo), `date`/`displayDate` (first publish), `updated`/`displayUpdated`
   (last substantive update), `author`, and 3-5 `faqs` (plain text; they
   render on the page and in the FAQPage JSON-LD).
4. **Cover** - one photo per article, never reused across articles.
   Landscape, cropped to 16:10:
   - `public/images/articles/<slug>.png` at 2880x1800 (the page; next/image
     resizes it)
   - `public/images/articles/social/<slug>.jpg` at 1200x750, JPEG quality ~82
     (share cards and structured data; keep under ~500 KB)
   Muted, natural-light street or station photography of the CTA, in family
   with the existing covers. Pexels photos are free for commercial use.
   When Pexels has nothing strong for a city, use Unsplash, free license
   only (never an Unsplash+ photo). Pick photos that show the real system
   (its trains, buses, stations or signs) and match the article. Check the
   photo's own location and description, and zoom in to read signs and
   route names, so the cover is what the alt text says it is.
5. **Links** - link to 2-3 related articles from the body, add a link back
   from at least one existing article, and add the article to the footer's
   Articles column (`src/components/Footer.tsx`). The sitemap, Resources
   page, share tags, Article/Breadcrumb/FAQPage JSON-LD and the FAQ cards
   come from `posts.ts` automatically.

## The process for each article

One article at a time, start to finish, before the next one starts.

1. **Research.** Every non-data fact is read on a live page of the
   agency's own site first (transitchicago.com, mbta.com). Every number is
   computed from its source (the agency's data feed or open data portal),
   never copied from memory or another article. Keep the source for each
   fact; they become the Sources list.
2. **Write the whole article** to the pattern above and the voice rules
   below: content file, registration, `posts.ts` entry, cover, links.
3. **Audit it for perfection.**
   - Accuracy: re-check every number and claim against its source, and
     read every superlative for its scope ("the busiest", "the first",
     "of these years").
   - Sources: every outside fact has a link in the Sources list.
   - Voice: run the /humanizer skill on the article file and its FAQ
     answers (list what still reads as machine written, then fix it),
     then grep the copy (body, headings,
     source notes, title, description, FAQ) for colons, semicolons,
     dashes, "says|lists|we found|we read|we checked" and dated
     "read on / searched on" lines.
   - Site patterns: only the shared components; no h2 that repeats
     another article's h2 word for word; title and description lengths;
     the H1 does not leave one word alone on a line at desktop.
   - Search and AI answers: the title carries the main search phrase;
     the description gives the answer and that phrase; the first
     paragraph answers the main question with numbers, in a form an AI
     answer can quote whole; h2s read like the questions people search
     ("Does the MBTA run 24 hours?"); every FAQ is a question people ask,
     answered in one to three plain sentences that match the body; the
     article links to two or three related ones and gets a link back;
     the Article, Breadcrumb and FAQPage JSON-LD render (they come from
     `posts.ts`).
   - The page itself: lint, build, then read the rendered page top to
     bottom at 375px and desktop (see Checks before publishing).
   - An independent reviewer reads the finished article against its
     sources and reports anything wrong. Fix what it finds.
4. **Show Charles on localhost.** Nothing is committed to `main` or
   pushed without his word: every push to `main` deploys to production.

## Writing

- Answer first: the opening paragraph states the main finding with numbers.
- Sentence-case headings that match how people search ("The 10 busiest CTA
  L stations in 2026").
- Every number is computed from its source; every non-data fact is checked
  on a live page (transitchicago.com first). End with a "Sources" list for
  outside data.
- Say what a metric measures when it could be misread (station entries are
  not total rail rides).
- Read the rendered page top to bottom, then run the humanizer pass: no
  filler, "not just X", slogan endings, or puffery.
- No colons, semicolons or dashes anywhere in new copy (body, list items,
  headings, source notes, title, description, FAQ). Avoid clock times with
  a colon ("between 5 and 6 a.m."), and write source links as
  "MBTA, Fares" rather than "MBTA: Fares".
- State facts directly. No chains of "the CTA says" or "the listing
  says", and no lines about our own research ("we checked", "we read",
  "we searched on November 22"). One plain "the MBTA says" for a claim
  that is the agency's own is fine. At most "as of November 2026" where a
  fact can change.
- Wherever an article tells readers which app to use for something
  Transit Stats does (tracking rides, stats, arrivals), Transit Stats
  comes first and links to "/". Describe it by what it does and that it
  is free. Never the upgrade price, version numbers or ads.
- A city must be live in the public App Store version before an article
  tells its riders to track rides there with Transit Stats.

## Data sources

Boston (MBTA):

- The MBTA's V3 API (`api-v3.mbta.com`, public, read without a key):
  routes, stops, trips and schedules, for station counts, terminals, line
  lengths and first and last trips.
- mbta.com pages for fares, hours, history, accessibility and how to
  ride.
- MBTA open data portal (`mbta-massdot.opendata.arcgis.com`) for
  ridership.

Chicago (CTA):

- City of Chicago open data (Socrata): `6iiy-9s97` CTA daily boarding
  totals, `5neh-572f` L station entries, `jyb9-n7fm` bus route totals.
  The CTA restated 2025 ridership in March 2026; compare 2025+ figures only
  with other 2025+ figures.
- Transit Stats ride data (the app's production database) - read-only, and
  only with the owner's approval each time.

## Refreshing an article

Keep the slug, title and structure (they carry the ranking), update the
numbers and anything they change in the text, set `updated`/
`displayUpdated` to the refresh date (the byline, `dateModified`,
`og:modified_time` and the sitemap all read it), and re-run the checks.

## Checks before publishing

- `npm run lint` and `npm run build`
- Rendered page: one H1, title/description lengths, `og:type` article,
  share image 1200x750, FAQ JSON-LD matches the visible answers
- Phone (375px) and desktop: no sideways scroll, chart labels don't wrap
- Local preview gotcha: after replacing an image at the same path, clear
  `.next/dev/cache/images` (and `.next/cache/images`) or the dev server
  keeps serving the old one.
