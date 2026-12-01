import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import HorizontalBarChart from "@/components/charts/HorizontalBarChart";

// Every length is measured along the shapes the MBTA publishes (its V3 API).
// A bus route's length is its main path, the pattern most of its weekday
// trips take in each direction, and the longer of the two directions.
// Subway lines use the MBTA's canonical patterns, one per branch. Commuter
// Rail lines use their longest typical trip, named in each row. Ride times
// are from the MBTA's schedules for Wednesday, December 2, 2026. Read in
// December 2026.
const glance = [
  { value: "62.9 mi", label: "Longest Commuter Rail trip, to Wickford Junction" },
  { value: "19 mi", label: "Longest bus route, the 354" },
  { value: "17.7 mi", label: "Longest subway trip, Alewife to Braintree" },
  { value: "1.2 mi", label: "Shortest bus route, the SLW" },
];

const longestBusRoutes = [
  { name: "354 State Street to North Burlington", value: 19 },
  { name: "76 Alewife to Lincoln Lab via Hanscom", value: 16.3 },
  { name: "450 Salem Depot to Haymarket", value: 15.6 },
  { name: "350 North Burlington to Alewife", value: 15.1 },
  { name: "505 Waltham Center to downtown", value: 14.6 },
  { name: "428 Oaklandvale to Haymarket", value: 14.3 },
  { name: "429 Northgate to Lynn", value: 14.2 },
  { name: "34E Walpole Center to Forest Hills", value: 13.9 },
  { name: "436 Liberty Tree Mall to Lynn", value: 13.4 },
  { name: "455 Salem Depot to Wonderland", value: 13.2 },
];

const subwayLines = [
  { name: "Red Line, Alewife to Braintree", value: 17.7 },
  { name: "Green Line D, Union Square to Riverside", value: 14.4 },
  { name: "Red Line, Alewife to Ashmont", value: 11.9 },
  { name: "Orange Line", value: 11 },
  { name: "Green Line E, Medford/Tufts to Heath Street", value: 8.6 },
  { name: "Green Line B, Government Center to Boston College", value: 6.4 },
  { name: "Blue Line", value: 6 },
  { name: "Green Line C, Government Center to Cleveland Circle", value: 5.1 },
  { name: "Mattapan Trolley", value: 2.5 },
];

const commuterRail = [
  { name: "Providence/Stoughton to Wickford Junction", value: 62.9 },
  { name: "Fall River/New Bedford to New Bedford", value: 60 },
  { name: "Fitchburg to Wachusett", value: 53.4 },
  { name: "Framingham/Worcester to Worcester", value: 44.3 },
  { name: "Newburyport/Rockport to Newburyport", value: 36.3 },
  { name: "Kingston", value: 35.2 },
  { name: "Haverhill", value: 32.9 },
  { name: "Franklin/Foxboro to Forge Park/495", value: 30.4 },
  { name: "Greenbush", value: 27.7 },
  { name: "Lowell", value: 25.2 },
  { name: "Needham", value: 13.6 },
  { name: "Fairmount", value: 9.2 },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The longest MBTA bus route is the 354, about 19 miles from State
        Street in downtown Boston to North Burlington. On the subway the
        longest trip is the Red Line from Alewife to Braintree, about 17.7
        miles. The longest of all is a Commuter Rail ride on the
        Providence/Stoughton Line to Wickford Junction in Rhode Island, about
        62.9 miles from South Station.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> to show riders their own
        trips, including how far each one went, so we measured how far the
        routes themselves go.
      </p>

      <h2 id="at-a-glance">The longest MBTA routes at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <p>
        These are distances along the path each route takes, not straight
        lines on a map. For a bus route that means the path most of its trips
        take. Subway lines with branches are listed by branch, and each
        Commuter Rail line by its longest regular trip.
      </p>

      <h2 id="bus-routes">The 10 longest MBTA bus&nbsp;routes</h2>
      <HorizontalBarChart data={longestBusRoutes} />
      <p>
        The 354 is an express bus between State Street and North Burlington,
        through Woburn. A trip takes from about 45 minutes to a little over
        an hour, depending on the time of day.
      </p>
      <p>
        All ten run out to the suburbs. Five go to the North Shore, around
        Lynn, Salem and Saugus. The rest go to Burlington, Lincoln Lab by
        Hanscom Field, Waltham and Walpole.
      </p>
      <p>
        Our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link> covers fares
        and how to ride.
      </p>

      <h2 id="subway-lines">MBTA subway lines ranked by&nbsp;length</h2>
      <HorizontalBarChart data={subwayLines} />
      <p>
        The Red Line splits in two south of JFK/UMass, so it has two lengths.
        The Green Line has four branches that share a tunnel downtown, so each
        branch is listed on its own.
      </p>

      <h2 id="red-line">How long is the Red&nbsp;Line?</h2>
      <p>
        The Red Line runs about 17.7 miles from Alewife to Braintree and
        about 11.9 miles from Alewife to Ashmont. In the middle of a weekday a
        trip from Alewife to Braintree takes about 46 minutes, and to Ashmont
        about 36.
      </p>
      <p>
        It has 22 stations, the most of the heavy rail lines. Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        has where each line goes.
      </p>

      <h2 id="commuter-rail">The longest Commuter Rail&nbsp;lines</h2>
      <HorizontalBarChart data={commuterRail} />
      <p>
        The Providence/Stoughton Line runs into Rhode Island. Eight trains
        a weekday go all the way to Wickford Junction, about 1 hour 45 minutes
        from South Station. The other Rhode Island trains end at Providence,
        about 70 minutes out.
      </p>
      <p>
        The Fairmount Line is the shortest, about 9.2 miles from South
        Station to Readville, all inside Boston.
      </p>
      <p>
        Fares on these lines depend on how far out you ride. Our guide to{" "}
        <Link href="/mbta-commuter-rail-zones-fares">
          MBTA Commuter Rail zones and fares
        </Link>{" "}
        has the price for each zone.
      </p>

      <h2 id="shortest">The shortest MBTA&nbsp;routes</h2>
      <p>
        The shortest MBTA route of all is the East Boston ferry, about half a
        mile across the harbor between Long Wharf and Lewis Mall. The shortest
        bus route is the SLW, about 1.2 miles between South Station and Silver
        Line Way. The 121 in East Boston, from Maverick to
        Eagle Square or Wood Island, is under 2 miles. On the subway the
        Mattapan Trolley is shortest, about 2.5 miles from Ashmont to Mattapan.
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
          (routes, route patterns and their shapes, and schedules)
        </li>
        <li>
          <a
            href="https://www.mbta.com/schedules/commuter-rail"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Commuter Rail
          </a>{" "}
          (the Commuter Rail lines)
        </li>
      </ul>
    </>
  );
}
