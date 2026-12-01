import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";

// Ride times, how often the SL1 and the Blue Line come, the SL1's stops and
// its first and last trips are computed from the MBTA's own data (its V3
// API, the schedules for Wednesday, December 2, 2026, trips leaving between
// 10 a.m. and 2 p.m.). Fares, the free rides from the airport, the Massport
// shuttle, the ferry, paying, ticket machines, other routes from the airport
// and the help at Airport station are from mbta.com, read in December 2026.
// The first SL1 counted is the first that leaves Terminal A (earlier trips
// start at Silver Line Way). Ferry stops and weekend service are from the V3
// API (no Logan boats are scheduled on December 5 or 6, 2026).
const glance = [
  { value: "About 25 min", label: "Terminal A to South Station on the SL1" },
  { value: "5 min", label: "Airport station to State on the Blue Line" },
  { value: "Free", label: "SL1 and shuttle rides from the airport" },
  { value: "$2.40", label: "Fare to the airport on the SL1 or Blue Line" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        Two T routes are the main ways between Logan Airport and downtown
        Boston. The SL1 Silver Line bus stops at
        every terminal and runs to South Station in about 25 minutes, and it
        is free from the airport. The Blue Line stops at Airport station, a
        free Massport shuttle ride from the terminals, and gets downtown in
        5 to 7 minutes. Going to the airport costs $2.40 either way.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        MBTA trip, airport runs included.
      </p>

      <h2 id="overview">Logan Airport on the T at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <ul>
        <li>
          <strong>Take the SL1</strong> if you&rsquo;re heading to South
          Station, the Red Line or a Commuter Rail train, since it goes
          straight there from the curb.
        </li>
        <li>
          <strong>Take the Blue Line</strong> if you&rsquo;re heading to
          downtown, the Orange Line or the Green Line.
        </li>
      </ul>

      <h2 id="sl1">Taking the SL1 bus from&nbsp;Logan</h2>
      <p>
        The SL1 picks up at every terminal and is free when you get on at the
        airport. On its way to South Station it stops in the Seaport, at Silver
        Line Way, World Trade Center and Courthouse.
      </p>
      <p>
        From Terminal A, its first airport stop, the ride to South Station
        takes about 25 minutes in the middle of a weekday. On weekdays a bus
        comes about every 8 minutes at midday. The first one leaves Terminal
        A at about half past 5 in the morning and the last a little after 1
        a.m. The last four buses, from about half past midnight, skip World
        Trade Center and Courthouse and end on Summer Street by South Station
        instead of in the station.
      </p>
      <p>
        At South Station you can change to the Red Line or Commuter Rail.
      </p>

      <h2 id="blue-line">Taking the Blue Line to and from&nbsp;Logan</h2>
      <p>
        The Blue Line&rsquo;s Airport station isn&rsquo;t in the terminals. A
        free Massport shuttle runs between every terminal and the station.
      </p>
      <p>
        From Airport station, inbound trains reach Aquarium in about 4
        minutes, State in 5 and Government Center in 7. At State you can
        change to the Orange Line, and at Government Center to the Green Line.
        In the middle of a weekday a train leaves Airport every 6 or 7
        minutes.
      </p>
      <p>
        The Blue Line costs $2.40 from Airport station. The shuttle is free.
        Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        has the hours and the rest of the system.
      </p>

      <h2 id="to-logan">Getting to Logan on the&nbsp;T</h2>
      <p>
        The SL1 from South Station reaches Terminal A in about 17 minutes,
        then stops at the other terminals. It charges the subway fare, $2.40,
        but if you transfer from the Red Line to the SL1 the SL1 ride is free.
      </p>
      <p>
        On the Blue Line, ride outbound to Airport station and take the
        Massport shuttle to your terminal.
      </p>
      <p>
        From Providence there is a way in too. Take the Providence/Stoughton
        Line Commuter Rail to South Station and change to the SL1.
      </p>

      <h2 id="ferry">The ferry to and from&nbsp;Logan</h2>
      <p>
        Ferries leave the Logan Airport Ferry Terminal for Long Wharf, Lovejoy
        Wharf by North Station, the Aquarium, the Seaport, Winthrop, Quincy,
        Hingham and Hull. A free Massport shuttle runs from the terminals to
        the ferry dock.
      </p>
      <p>
        A trip inside the inner harbor, such as Logan to Long Wharf or the
        Seaport, costs $2.40. Winthrop and Quincy cost $6.50, and Hingham and
        Hull $9.75. Unlike the SL1, the ferry isn&rsquo;t free from the
        airport.
      </p>
      <p>
        The schedule changes with the seasons, with more boats in the summer.
        On the early December 2026 schedule no ferries leave Logan on
        weekends, and there are none on Christmas Day or New Year&rsquo;s Day,
        so check the schedule before you go. Our{" "}
        <Link href="/mbta-ferry-guide">guide to MBTA ferries</Link> has every
        route and dock.
      </p>

      <h2 id="paying">How to pay at&nbsp;Logan</h2>
      <p>
        Tap a contactless credit or debit card, phone or watch on the Charlie
        reader on the bus or at the subway gate. Fare machines in the Logan
        terminals, at Airport station and at South Station sell CharlieCards
        and CharlieTickets.
      </p>
      <p>
        Ferry tickets are sold at fare machines and in the mTicket app, and
        you can also pay on board by contactless or cash. Commuter Rail
        tickets come from the mTicket app or the ticket booth at South
        Station.
      </p>

      <h2 id="other-routes">Other T routes from the&nbsp;airport</h2>
      <ul>
        <li>
          <strong>The SL3</strong> stops at Airport station and runs to
          Chelsea, where you can change to Commuter Rail and buses.
        </li>
        <li>
          <strong>The 104 bus</strong> stops at Airport station and runs to
          Malden Center, on the Orange Line and Commuter Rail.
        </li>
      </ul>
      <p>
        We cover those routes and the rest of the system in our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link>.
      </p>

      <h2 id="before-going">Before you&nbsp;go</h2>
      <p>
        Transit ambassadors work at Airport station and around the T. They
        wear bright red shirts or jackets with the T logo and can help with
        directions and fares.
      </p>
      <p>
        If you use The RIDE, a trip that starts at any Logan terminal and
        ends within three quarters of a mile of a subway station is free.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/destinations/logan-airport"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Logan Airport
          </a>{" "}
          (the SL1, the Blue Line and the Massport shuttle, the ferry, paying,
          other routes, Providence and The RIDE)
        </li>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (ride times, stops, ferry stops and weekend boats, how often trains
          and buses come, first and last trips)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/subway-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Subway Fares
          </a>{" "}
          (the $2.40 fare on the subway and the SL1)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/ferry-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Ferry Fares
          </a>{" "}
          (inner harbor fares from the Logan ferry terminal)
        </li>
        <li>
          <a
            href="https://www.massport.com/logan-airport/getting-to-logan/on-airport-shuttle"
            target="_blank"
            rel="noopener noreferrer"
          >
            Massport, On-Airport Shuttle
          </a>{" "}
          (the shuttle to Airport station and the ferry dock)
        </li>
      </ul>
    </>
  );
}
