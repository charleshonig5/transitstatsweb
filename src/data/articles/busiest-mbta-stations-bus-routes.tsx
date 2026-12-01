import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import HorizontalBarChart from "@/components/charts/HorizontalBarChart";

// MBTA open data portal, downloaded December 2026:
//   Fall 2025 MBTA Rail Ridership by Hour, Route/Line, and Stop (the Fall 2025
//   rating, August 24 to December 13, 2025, holidays and days with a
//   diversion on that line left out). A station's figure is the sum of
//   total_ons / number_service_days over every line, direction and hour, so
//   it counts everyone who gets on a train there, riders changing lines
//   included. The file covers the Red, Orange, Blue and Green Lines.
//   MBTA Bus Ridership by Trip, Season, Route, Line, and Stop (Fall 2025 and
//   Fall 2024 files). A route's figure is the sum of average boardings over
//   every trip and stop. The 2025 file splits weekdays into "Wkdy" and "Fri",
//   and its trip sample counts (about 4 to 1) show "Wkdy" is Monday to
//   Thursday, so a 2025 weekday figure is (4 x Wkdy + Fri) / 5, comparable
//   with the 2024 file's Monday to Friday "weekday". Silver Line routes are in
//   the bus file.
// Route changes are from mbta.com's Bus Network Redesign pages.
const glance = [
  { value: "40,301", label: "Weekday boardings at Downtown Crossing, the busiest station" },
  { value: "13,406", label: "Weekday boardings on the 66, the busiest bus route" },
  { value: "474,413", label: "Weekday boardings on the four subway lines" },
  { value: "328,488", label: "Weekday boardings on MBTA buses" },
];

const stations = [
  { name: "Downtown Crossing", value: 40301 },
  { name: "Park Street", value: 39110 },
  { name: "State", value: 24753 },
  { name: "Government Center", value: 23695 },
  { name: "South Station", value: 17720 },
  { name: "North Station", value: 17590 },
  { name: "Back Bay", value: 13412 },
  { name: "Harvard", value: 12980 },
  { name: "Kendall/MIT", value: 11278 },
  { name: "Central", value: 10394 },
];

const lines = [
  { name: "Red Line", value: 169165 },
  { name: "Orange Line", value: 140870 },
  { name: "Green Line, all four branches", value: 101689 },
  { name: "Blue Line", value: 62688 },
];

const busRoutes = [
  { name: "66 Harvard to Nubian", value: 13406 },
  { name: "116 Wonderland to Maverick", value: 11913 },
  { name: "23 Ashmont to Ruggles", value: 11749 },
  { name: "28 Mattapan to Ruggles", value: 10893 },
  { name: "1 Harvard to Nubian", value: 9997 },
  { name: "SL3 Chelsea to South Station", value: 9090 },
  { name: "111 Woodlawn to Haymarket", value: 9008 },
  { name: "39 Forest Hills to Back Bay", value: 8847 },
  { name: "57 Watertown Yard to Kenmore", value: 8488 },
  { name: "109 Linden Square to Harvard", value: 8082 },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        Downtown Crossing is the busiest MBTA subway station, with about 40,300
        boardings on an average weekday in fall 2025. Park Street is a close
        second. The busiest bus route is the 66 between Harvard and Nubian,
        with about 13,400 boardings a weekday. These rankings come from the
        MBTA&rsquo;s own ridership counts.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        MBTA trip. These rankings use the MBTA&rsquo;s own counts, which cover
        every rider, not just our users.
      </p>

      <h2 id="at-a-glance">MBTA ridership at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <p>
        A boarding is one person getting on one train or bus. Someone who
        rides the Red Line to Park Street and changes to the Green Line counts
        as a boarding at both their first station and Park Street. That&rsquo;s
        why the stations where lines meet rank so high.
      </p>

      <h2 id="busiest-stations">The 10 busiest MBTA subway&nbsp;stations</h2>
      <p>Boardings on an average weekday in fall 2025.</p>
      <HorizontalBarChart data={stations} />
      <ol>
        <li>
          <strong>Downtown Crossing</strong>, Red and Orange Lines, 40,301
        </li>
        <li>
          <strong>Park Street</strong>, Red and Green Lines, 39,110
        </li>
        <li>
          <strong>State</strong>, Blue and Orange Lines, 24,753
        </li>
        <li>
          <strong>Government Center</strong>, Blue and Green Lines, 23,695
        </li>
        <li>
          <strong>South Station</strong>, Red Line, 17,720
        </li>
        <li>
          <strong>North Station</strong>, Orange and Green Lines, 17,590
        </li>
        <li>
          <strong>Back Bay</strong>, Orange Line, 13,412
        </li>
        <li>
          <strong>Harvard</strong>, Red Line, 12,980
        </li>
        <li>
          <strong>Kendall/MIT</strong>, Red Line, 11,278
        </li>
        <li>
          <strong>Central</strong>, Red Line, 10,394
        </li>
      </ol>
      <p>
        The top six are all downtown, and each sits next to another line or a
        Commuter Rail station. Back Bay and three Red Line stops in Cambridge,
        Harvard, Kendall/MIT and Central, round out the top 10.
      </p>

      <h2 id="weekends">The busiest station on&nbsp;weekends</h2>
      <p>
        On weekends Park Street takes the top spot. It had about 42,400
        boardings on an average Saturday, more than on a weekday, and about
        28,700 on a Sunday. Downtown Crossing drops to about 26,300 on a
        Saturday.
      </p>

      <h2 id="lines">MBTA subway lines by&nbsp;ridership</h2>
      <p>Boardings on an average weekday in fall 2025.</p>
      <HorizontalBarChart data={lines} />
      <p>
        The Red Line carries the most riders. Of the four Green Line branches
        the E is busiest, with about 34,400 boardings a weekday, then the D,
        the B and the C. Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        has where each one goes.
      </p>

      <h2 id="quietest">The quietest subway&nbsp;stations</h2>
      <p>
        On the four subway lines the quietest stations are Green Line surface
        stops. Woodland and Waban on the D and Heath Street at the end of the
        E each had under 200 boardings on an average weekday. The Mattapan
        Trolley isn&rsquo;t in these counts.
      </p>

      <h2 id="busiest-routes">The 10 busiest MBTA bus&nbsp;routes</h2>
      <p>Boardings on an average weekday in fall 2025.</p>
      <HorizontalBarChart data={busRoutes} />
      <ol>
        <li>
          <strong>66</strong>, Harvard to Nubian, 13,406
        </li>
        <li>
          <strong>116</strong>, Wonderland to Maverick, 11,913
        </li>
        <li>
          <strong>23</strong>, Ashmont to Ruggles, 11,749
        </li>
        <li>
          <strong>28</strong>, Mattapan to Ruggles, 10,893
        </li>
        <li>
          <strong>1</strong>, Harvard to Nubian, 9,997
        </li>
        <li>
          <strong>SL3</strong>, Chelsea to South Station, 9,090
        </li>
        <li>
          <strong>111</strong>, Woodlawn to Haymarket, 9,008
        </li>
        <li>
          <strong>39</strong>, Forest Hills to Back Bay, 8,847
        </li>
        <li>
          <strong>57</strong>, Watertown Yard to Kenmore, 8,488
        </li>
        <li>
          <strong>109</strong>, Linden Square to Harvard, 8,082
        </li>
      </ol>
      <p>
        All ten are Frequent Bus routes, which the MBTA runs every 15 minutes
        or better all day. Two of them jumped from fall 2024 after route
        changes in December 2024. The 117 was folded into the 116, which went
        from about 6,700 boardings a weekday to about 11,900, a little less
        than the two routes carried together. The 109 was extended from
        Sullivan to Harvard and more than doubled.
      </p>
      <p>
        Bus boardings across the system were a little higher than in fall
        2024. Our look at{" "}
        <Link href="/mbta-ridership-by-year">MBTA ridership by year</Link> has
        the long view. Our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link> covers fares
        and how to ride, and our list of the{" "}
        <Link href="/longest-mbta-routes-lines">longest MBTA routes</Link> has
        the other end of the scale.
      </p>

      <h2 id="bus-stations">The busiest places to catch a&nbsp;bus</h2>
      <p>
        Forest Hills, at the south end of the Orange Line, is the busiest bus
        station, with about 13,500 bus boardings on an average weekday. Nubian
        in Roxbury is next, with about 11,100.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/6494749a29c648018820d0e49636205c"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, Fall 2025 MBTA Rail Ridership by Hour,
            Route/Line, and Stop
          </a>{" "}
          (station and line boardings)
        </li>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/8daf4a33925a4df59183f860826d29ee"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, MBTA Bus Ridership by Trip, Season, Route,
            Line, and Stop
          </a>{" "}
          (bus route and stop boardings, fall 2024 and 2025)
        </li>
        <li>
          <a
            href="https://www.mbta.com/projects/phase-1-service-changes"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Bus Network Redesign Phase 1 Service Changes
          </a>{" "}
          (the 116, 117 and 109 changes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (route names and Frequent Bus routes)
        </li>
      </ul>
    </>
  );
}
