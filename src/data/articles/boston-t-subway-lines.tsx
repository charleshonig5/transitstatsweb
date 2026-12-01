import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Lines, stations and stops per line, line lengths and first and last trains
// are computed from the MBTA's own data (its V3 API: routes, stops,
// canonical route shapes, and the schedules for December 2 to 6, 2026).
// A station or stop is counted once for every line that stops there, and
// once in the system total. Line lengths are measured along each route's
// shape. Accessibility is the MBTA's wheelchair flag on each station. The
// history, fares, passes, transfers, the inbound and outbound rule, bikes
// and the destinations are from mbta.com, read in December 2026.
const systemStats = [
  { value: "4", label: "Subway lines, plus the Mattapan Trolley" },
  { value: "124", label: "Stations and stops, shared ones counted once" },
  { value: "$2.40", label: "Fare for one subway ride" },
  { value: "1897", label: "Year North America’s first subway opened" },
];

const passPrices = [
  { name: "1-Day pass", value: "$11" },
  { name: "7-Day pass", value: "$22.50" },
  { name: "Monthly LinkPass", value: "$90" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The T is Boston&rsquo;s subway, run by the MBTA. It has four lines
        named for colors, the Red, Orange, Blue and Green Lines, plus the
        Mattapan Trolley, with 124 stations and stops between them. A ride
        costs $2.40 wherever you get on. No line runs all night. The last
        trains leave between about midnight and 1 a.m., the Mattapan Trolley a
        little later, and about an hour later on Friday and Saturday nights.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        MBTA trip. Its Arrivals tab shows live times for T stations and bus
        stops, and the app is free.
      </p>

      <h2 id="the-t">What is the T in&nbsp;Boston?</h2>
      <StatGrid stats={systemStats} />
      <p>
        &ldquo;The T&rdquo; is what Boston calls the MBTA, the Massachusetts
        Bay Transportation Authority, and its subway most of all. The MBTA was
        voted into law on August 3, 1964, and runs the subway, buses,
        Commuter Rail and ferries for the Boston area.
      </p>
      <p>
        The subway is older than the MBTA. The Tremont Street subway opened in
        1897 as North America&rsquo;s first subway tunnel, and Green Line
        trains still use it between Government Center, Park Street and
        Boylston.
      </p>
      <p>
        The colors came from a new transit map drawn after 1965. Red went to
        the line that ended at Harvard, for the school&rsquo;s crimson, and
        blue to the line that runs under Boston Harbor. The team that made the
        map picked orange and green at random.
      </p>

      <h2 id="lines">The four MBTA subway lines and where they&nbsp;go</h2>
      <p>
        Three of the lines are heavy rail trains in tunnels and on their own
        tracks. The Green Line is a light rail line, with trolley style trains
        that run on the street for part of the way.
      </p>
      <ul>
        <li>
          <strong>The Red Line</strong> runs from Alewife in Cambridge,
          through Harvard, Kendall/MIT, Park Street, Downtown Crossing and
          South Station, and splits after JFK/UMass. One branch ends at
          Ashmont and the other at Braintree. It has 22 stations.
        </li>
        <li>
          <strong>The Mattapan Trolley</strong> carries on from the Red Line
          at Ashmont to Mattapan, with eight stops counting Ashmont.
        </li>
        <li>
          <strong>The Orange Line</strong> runs between Oak Grove in Malden
          and Forest Hills, through North Station,
          Haymarket, State, Downtown Crossing and Back Bay. It has 20
          stations.
        </li>
        <li>
          <strong>The Blue Line</strong> runs between Wonderland in Revere
          and Bowdoin downtown, under the harbor and through Airport station.
          It has 12 stations.
        </li>
        <li>
          <strong>The Green Line</strong> has four branches. The B ends at
          Boston College, the C at Cleveland Circle, the D at Riverside and the
          E at Heath Street. At the other end, D trains go to Union Square in
          Somerville, E trains to Medford/Tufts, and B and C trains to
          Government Center. It has 69 stations and stops in all.
        </li>
      </ul>
      <p>
        A station that two lines share is counted once for each line here, so
        the lines add up to more than 124. Six downtown stations connect two
        lines. Park Street has the Red and Green Lines, Downtown Crossing the
        Red and Orange, State the Orange and Blue, Government Center the Green
        and Blue, and Haymarket and North Station the Green and Orange.
      </p>
      <p>
        The longest trip on one line is the Red Line from Alewife to
        Braintree, about 17.7 miles. The Green Line&rsquo;s D branch is next,
        about 14.4 miles from Union Square to Riverside. Of the four lines the
        Blue Line is the shortest end to end, about 6 miles.
      </p>

      <h2 id="inbound">What inbound and outbound mean on the&nbsp;T</h2>
      <p>
        T signs and announcements talk about inbound and outbound trains.
        Inbound always means toward the four stations near Boston Common. Those are
        Park Street, State, Government Center and Downtown Crossing. Outbound
        means away from them.
      </p>
      <p>
        So a Red Line train from Alewife is inbound until it reaches Park
        Street, and the same train is outbound once it leaves Downtown
        Crossing for Braintree. Platforms also show the end of the line each
        train is heading for, which is the surer thing to check.
      </p>
      <p>
        Those four, along with Haymarket and North Station, are where you
        change lines. At Ashmont you change between the Red Line and the
        Mattapan Trolley. Downtown Crossing and Park Street are also{" "}
        <Link href="/busiest-mbta-stations-bus-routes">
          the busiest stations on the T
        </Link>
        . Coming in on the Orange Line and going to Harvard, for
        example, you change to the Red Line at Downtown Crossing.
      </p>

      <h2 id="green-line">Is the Green Line a subway or a&nbsp;trolley?</h2>
      <p>
        Both. Downtown it runs underground, partly in that 1897 tunnel. Out on
        the B, C and E branches it runs on the street, mostly down the
        middle, and stops at street level. The D branch runs on its own tracks,
        an old railroad line that began rapid transit service in 1959.
      </p>
      <p>
        At a street stop there is no fare gate. If you get on at the front
        door you pay at the fare box with a CharlieCard, a CharlieTicket or
        cash. With a contactless card or phone you can get on at any door and
        tap there.
      </p>
      <p>
        The Silver Line shows up on subway maps too, but it is a bus. Its SL1,
        SL2 and SL3 routes charge the subway fare, and some of their stops
        are underground with fare gates. Our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link> covers the
        Silver Line and the rest of the bus routes.
      </p>

      <h2 id="destinations">Which T line goes&nbsp;where</h2>
      <ul>
        <li>
          <strong>Logan Airport</strong> is on the Blue Line at Airport
          station, where a free Massport shuttle goes to every terminal. The
          SL1 bus also stops at every terminal and runs to South Station, and
          it is free from the airport. Our guide to{" "}
          <Link href="/mbta-logan-airport">getting to Logan on the T</Link>{" "}
          has the ride times.
        </li>
        <li>
          <strong>Fenway Park</strong> is a walk from Kenmore, which B, C and
          D trains stop at, and from Fenway, a D train stop. E trains don&rsquo;t
          go there. Our guide to{" "}
          <Link href="/mbta-fenway-td-garden-gillette">
            Fenway, TD Garden and Gillette on the T
          </Link>{" "}
          covers game days.
        </li>
        <li>
          <strong>TD Garden</strong> sits above North Station, on the Orange
          and Green Lines.
        </li>
        <li>
          <strong>Boston Common</strong> is at Park Street, on the Red and
          Green Lines.
        </li>
        <li>
          <strong>Harvard</strong> and <strong>MIT</strong> are on the Red
          Line, at Harvard and Kendall/MIT.
        </li>
        <li>
          <strong>Commuter Rail</strong> trains leave from South Station on
          the Red Line and North Station on the Orange and Green Lines.
        </li>
      </ul>

      <h2 id="hours">When the T&nbsp;runs</h2>
      <p>
        No MBTA subway line runs 24 hours. On weekdays and Saturdays the first
        trains leave the ends of the lines around 5 a.m. On Sundays they start
        around 6 a.m., a little earlier on the Green Line and the Mattapan
        Trolley.
      </p>
      <p>
        From Sunday to Thursday the last trains leave the ends of the lines
        between about midnight and 1 a.m., and the Mattapan Trolley about half
        an hour later. It depends on the line and the direction. The last Green Line train toward Medford/Tufts leaves
        Heath Street a little before 1 a.m., for example, but the last one
        the other way leaves Medford/Tufts around a quarter past midnight. On
        Friday and Saturday nights everything runs about an hour later, until
        nearly 2 a.m. on the Green and Blue Lines. The Mattapan Trolley runs
        latest of all.
      </p>
      <p>
        Those are departure times from the end of each line on the
        MBTA&rsquo;s fall 2026 schedule, so check the schedule for your own
        stop before a late trip. We list the last
        train from both ends of every line in{" "}
        <Link href="/does-mbta-run-24-hours">does the MBTA run 24 hours</Link>
        .
      </p>

      <h2 id="fares">T subway fares and&nbsp;passes</h2>
      <p>
        One subway ride costs $2.40 with a CharlieCard, a CharlieTicket, a
        contactless bank card or phone, or cash. The same fare covers the
        Mattapan Trolley and the SL1, SL2 and SL3 buses. With a reduced fare
        card it costs $1.10, and children 11 and under ride free. Our{" "}
        <Link href="/mbta-charliecard-guide">CharlieCard guide</Link> covers
        where to get a card and how to load it.
      </p>
      <p>
        Since September 1, 2026 the MBTA has been trying out a new transfer
        rule. Within two hours of your first tap you can change between the
        subway, buses and ferries as often as you like and pay only the fare
        of the most expensive ride. Use the same card or phone the whole way.
        Cash and stored value CharlieTickets don&rsquo;t get transfers.
      </p>
      <p>
        Passes give you unlimited rides on the subway, local and express
        buses and the Silver Line. On a CharlieCard the 1-Day pass lasts 24 hours from the
        first time you use it, and the 7-Day pass seven days. Passes on a
        CharlieTicket start when you buy them.
      </p>
      <DataTable columns={["Pass", "Price"]} rows={passPrices} />

      <h2 id="riding">How to ride the&nbsp;T</h2>
      <ol>
        <li>
          <strong>Tap at the fare gate.</strong> Touch your CharlieCard,
          CharlieTicket, bank card or phone to the reader and walk through.
          Fare machines in every subway station sell tickets and add value
          to cards.
        </li>
        <li>
          <strong>Know your direction.</strong> Signs show the end of the
          line and whether a platform is inbound or outbound. On the Red Line,
          check whether a southbound train goes to Ashmont or Braintree. On
          the Green Line, check the letter of the branch.
        </li>
        <li>
          <strong>Check the train when it pulls in.</strong> The front shows
          the line and where it&rsquo;s going.
        </li>
        <li>
          <strong>Let people off first</strong>, then move all the way into
          the car.
        </li>
      </ol>
      <p>
        The MBTA marks 102 of the 124 stations and stops as accessible. Most
        of the 22 that aren&rsquo;t are Green Line stops on the street. The
        others are Bowdoin on the Blue Line, Boylston, Hynes Convention Center
        and Symphony on the Green Line, and Valley Road on the Mattapan
        Trolley. Elevators do go out of service, so check the MBTA&rsquo;s
        elevator alerts on the day you ride.
      </p>
      <p>
        Bikes that don&rsquo;t fold can go on the Red, Orange and Blue Lines
        outside weekday rush hours, two to a car, one at each end. On the Red
        and Orange Lines that means not between 7 and 10 a.m. or 4 and 7 p.m.
        on weekdays. They aren&rsquo;t allowed on the Green Line or the
        Mattapan Trolley at all, or on the platforms at Park Street, Downtown
        Crossing and Government Center. A folded bike can go on any train at any
        time.
      </p>
      <p>
        If you know Chicago, the T works a lot like{" "}
        <Link href="/chicago-l-train-lines">the Chicago L</Link>, with
        colored lines and one flat fare for a ride.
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
          (lines, stations and stops, line lengths, first and last trains,
          accessible stations)
        </li>
        <li>
          <a
            href="https://www.mbta.com/history"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, The History of the T
          </a>{" "}
          (the MBTA&rsquo;s founding, the Tremont Street subway, the D branch
          and the line colors)
        </li>
        <li>
          <a
            href="https://www.mbta.com/projects/green-line-extension-glx"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Green Line Extension
          </a>{" "}
          (Union Square and Medford/Tufts)
        </li>
        <li>
          <a
            href="https://www.mbta.com/guides/subway-guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Beginner&rsquo;s Guide to the Subway
          </a>{" "}
          (inbound and outbound, paying at street stops, the Silver Line)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/subway-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Subway Fares
          </a>{" "}
          (fares, transfers and passes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Fares Overview
          </a>{" "}
          (children&rsquo;s fares and the Monthly LinkPass)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/logan-airport"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Logan Airport
          </a>{" "}
          (the Blue Line, the Massport shuttle and the SL1)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/fenway-park"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Fenway Park
          </a>{" "}
          (Kenmore, Fenway and the E branch)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/td-garden"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, TD Garden
          </a>{" "}
          (North Station)
        </li>
        <li>
          <a
            href="https://www.mbta.com/bikes"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Bikes
          </a>{" "}
          (when bikes are allowed on each line, and the downtown platforms
          where they aren&rsquo;t)
        </li>
        <li>
          <a
            href="https://www.mbta.com/bikes/bringing-your-bike-or-micromobility-device-the-train"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Bringing Your Bike on the Train
          </a>{" "}
          (two bikes to a car, one at each end)
        </li>
        <li>
          <a
            href="https://www.mbta.com/alerts/access"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Accessibility alerts
          </a>{" "}
          (elevator closures)
        </li>
      </ul>
    </>
  );
}
