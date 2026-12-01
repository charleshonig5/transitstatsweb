import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";
import HorizontalBarChart from "@/components/charts/HorizontalBarChart";

// Every time is when a train or bus leaves the first stop of its trip, from
// the MBTA's own schedules (its V3 API) for Wednesday, December 2 to
// Sunday, December 6, 2026. Thursday matches Wednesday. Hours of service
// run from a line's first departure from either end to its last, counting
// every origin with five or more trips that day. These are the MBTA's fall
// 2026 schedules, which run through December 12, 2026. Holiday
// service is from mbta.com's holiday page, read in December 2026.
const glance = [
  { value: "0", label: "T subway lines that run 24 hours" },
  { value: "12 to 1 a.m.", label: "Last weeknight trains leave the ends of the four subway lines" },
  { value: "1 to 2 a.m.", label: "Last Friday and Saturday trains on the four lines" },
  { value: "3 a.m.", label: "First weekday trip on the 28 bus" },
];

const weekdayHours = [
  { name: "Mattapan Trolley", value: 20.5 },
  { name: "Green Line D", value: 20.2 },
  { name: "Green Line B", value: 20 },
  { name: "Green Line E", value: 20 },
  { name: "Green Line C", value: 19.9 },
  { name: "Blue Line", value: 19.7 },
  { name: "Red Line", value: 19.3 },
  { name: "Orange Line", value: 19.3 },
];

const lastWeeknight = [
  { name: "Red Line from Braintree", value: "12:10 a.m." },
  { name: "Red Line from Alewife or Ashmont", value: "12:30 a.m." },
  { name: "Orange Line from either end", value: "12:30 a.m." },
  { name: "Blue Line from Wonderland", value: "12:25 a.m." },
  { name: "Blue Line from Bowdoin", value: "12:52 a.m." },
  { name: "Green Line B from Boston College", value: "12:18 a.m." },
  { name: "Green Line B from Government Center", value: "1:02 a.m." },
  { name: "Green Line C from Cleveland Circle", value: "12:19 a.m." },
  { name: "Green Line C from Government Center", value: "12:53 a.m." },
  { name: "Green Line D from Riverside", value: "12:12 a.m." },
  { name: "Green Line D from Union Square", value: "12:56 a.m." },
  { name: "Green Line E from Medford/Tufts", value: "12:15 a.m." },
  { name: "Green Line E from Heath Street", value: "12:58 a.m." },
  { name: "Mattapan Trolley from Mattapan", value: "1:18 a.m." },
  { name: "Mattapan Trolley from Ashmont", value: "1:30 a.m." },
];

const lastFriday = [
  { name: "Red Line from Braintree", value: "1:09 a.m." },
  { name: "Red Line from Alewife or Ashmont", value: "1:29 a.m." },
  { name: "Orange Line from either end", value: "1:26 a.m." },
  { name: "Blue Line from Wonderland", value: "1:23 a.m." },
  { name: "Blue Line from Bowdoin", value: "1:51 a.m." },
  { name: "Green Line B from Boston College", value: "1:12 a.m." },
  { name: "Green Line B from Government Center", value: "1:56 a.m." },
  { name: "Green Line C from Cleveland Circle", value: "1:17 a.m." },
  { name: "Green Line C from Government Center", value: "1:52 a.m." },
  { name: "Green Line D from Riverside", value: "1:12 a.m." },
  { name: "Green Line D from Union Square", value: "1:50 a.m." },
  { name: "Green Line E from Medford/Tufts", value: "1:14 a.m." },
  { name: "Green Line E from Heath Street", value: "1:56 a.m." },
  { name: "Mattapan Trolley from Mattapan", value: "2:15 a.m." },
  { name: "Mattapan Trolley from Ashmont", value: "2:30 a.m." },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        No, the MBTA doesn&rsquo;t run 24 hours. No subway line or bus route
        runs all night. From Sunday to Thursday the last trains leave the ends
        of the lines between about midnight and 1 a.m., and the Mattapan
        Trolley about half an hour later. On Friday and Saturday nights they
        run about an hour later, until nearly 2 a.m. on the Green and Blue
        Lines. The first trains leave around 5 a.m. on weekdays and Saturdays
        and between about 5 and 6 a.m. on Sundays.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        MBTA trip, the late ones included.
      </p>

      <h2 id="all-night">Does the MBTA run all&nbsp;night?</h2>
      <StatGrid stats={glance} />
      <p>
        No. Every T line shuts down for a few hours each night, and so does
        every bus route. The 28 bus comes closest to all night, with
        under half an hour between its last trip and its first. On a weeknight nothing on the subway runs between
        about 2 and a quarter to 5 in the morning.
      </p>
      <p>
        On a weekday the Mattapan Trolley runs the longest day, about 20 and a
        half hours from its first trip to its last. The Red and Orange Lines
        run the shortest, a little over 19 hours.
      </p>
      <HorizontalBarChart data={weekdayHours} />
      <p>
        Those are hours from the first departure from either end of a line to
        the last, on a weekday.
      </p>

      <h2 id="last-trains">When the last T trains&nbsp;leave</h2>
      <p>
        The last train depends on the line and which end it leaves from. On
        the Blue and Green Lines it&rsquo;s later heading one way than the
        other. The last
        Green Line D train from Union Square leaves about 45 minutes after the
        last one from Riverside, for example.
      </p>
      <p>
        These are the last departures from Monday to Thursday nights on the
        MBTA&rsquo;s fall 2026 schedule, which runs through December 12. Sunday
        nights are within a few minutes of these, except the Green Line D from
        Union Square, which leaves about 15 minutes earlier.
      </p>
      <DataTable columns={["Last train", "Leaves"]} rows={lastWeeknight} />
      <p>
        Friday and Saturday nights run about an hour later. These are
        Friday&rsquo;s, and Saturday&rsquo;s are within about 10 minutes.
      </p>
      <DataTable columns={["Last train", "Leaves"]} rows={lastFriday} />
      <p>
        A train reaches the stops in the middle of the line later than these
        times, so check the schedule for your own stop before a late trip,
        and check again once the winter schedule starts after December 12.
      </p>

      <h2 id="first-trains">When the first T trains&nbsp;leave</h2>
      <p>
        On weekdays and Saturdays the first trains leave the ends of the lines
        between about a quarter to 5 and a quarter to 6 in the morning. The
        Green Line D from Riverside starts earliest on weekdays. The Red and
        Orange Lines start around a quarter past 5.
      </p>
      <p>
        On Sundays everything starts later. The Red, Orange and Blue Lines
        start around 6 a.m., and the Green Line and the Mattapan Trolley
        between about 5 and a little after 6.
      </p>

      <h2 id="late-buses">MBTA buses that run&nbsp;latest</h2>
      <p>
        No MBTA bus runs all night, but a few run past 2 a.m. From Monday to
        Thursday the last trips on the 23, 28, 57 and 111 leave after 2 a.m.
        The 28 then starts again with a trip at 3 a.m., the earliest of any
        route. On Friday and Saturday nights more routes run past 2 a.m.
      </p>
      <p>
        Most bus routes run from about 5 a.m. to 1 a.m. Our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link> has the rest
        of the routes and how to ride.
      </p>

      <h2 id="airport">Getting to and from Logan&nbsp;late</h2>
      <p>
        Leaving the Logan terminals late, the SL1 bus runs latest. On weekdays
        its last trip leaves Terminal A a little after 1 a.m., and it is free from the
        airport. Our guide to{" "}
        <Link href="/mbta-logan-airport">getting to Logan on the T</Link> has
        the Blue Line and ferry options.
      </p>

      <h2 id="holidays">T hours on&nbsp;holidays</h2>
      <p>
        On most major holidays the subway and buses run a weekend schedule.
        On Christmas Day 2026 and New Year&rsquo;s Day 2027 they run a Sunday
        schedule with the late Friday night hours added.
      </p>
      <p>
        New Year&rsquo;s Eve 2026 is different. The subway runs later than
        usual, and from 8 p.m. the subway, buses and ferries are free.
      </p>
      <p>
        The MBTA posts each holiday&rsquo;s schedule ahead of time, so check
        it before you travel.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (first and last trains and buses, December 2 to 6, 2026)
        </li>
        <li>
          <a
            href="https://www.mbta.com/holidays"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Holiday Service Schedules
          </a>{" "}
          (holiday schedules and New Year&rsquo;s Eve)
        </li>
        <li>
          <a
            href="https://www.mbta.com/guides/bus-guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Beginner&rsquo;s Guide to the Bus
          </a>{" "}
          (usual bus hours)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/logan-airport"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Logan Airport
          </a>{" "}
          (the free SL1 from the airport)
        </li>
      </ul>
    </>
  );
}
