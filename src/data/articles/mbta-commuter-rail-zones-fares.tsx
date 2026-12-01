import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Zone fares, interzone fares, monthly passes, the weekend pass, how to buy
// tickets and which station each line leaves from are from mbta.com, read in
// December 2026. Stations per zone are the MBTA's own zone for each
// Commuter Rail stop (its V3 API), counted once per station name. Ridership
// is the MBTA's monthly ridership by mode (its open data portal), average
// weekday Commuter Rail rides.
const glance = [
  { value: "11", label: "Fare zones, from 1A to 10" },
  { value: "$2.40", label: "Cheapest one way ride, in Zone 1A" },
  { value: "$13.25", label: "Most expensive one way ride, to Zone 10" },
  { value: "$10", label: "Unlimited rides all weekend, any zone" },
];

const zoneFares = [
  { name: "Zone 1A", value: "$2.40" },
  { name: "Zone 1", value: "$6.50" },
  { name: "Zone 2", value: "$7.00" },
  { name: "Zone 3", value: "$8.00" },
  { name: "Zone 4", value: "$8.75" },
  { name: "Zone 5", value: "$9.75" },
  { name: "Zone 6", value: "$10.50" },
  { name: "Zone 7", value: "$11.00" },
  { name: "Zone 8", value: "$12.25" },
  { name: "Zone 9", value: "$12.75" },
  { name: "Zone 10", value: "$13.25" },
];

const monthlyPasses = [
  { name: "Zone 1A", value: "$90" },
  { name: "Zone 1", value: "$214" },
  { name: "Zone 2", value: "$232" },
  { name: "Zone 3", value: "$261" },
  { name: "Zone 4", value: "$281" },
  { name: "Zone 5", value: "$311" },
  { name: "Zone 6", value: "$340" },
  { name: "Zone 7", value: "$360" },
  { name: "Zone 8", value: "$388" },
  { name: "Zone 9", value: "$406" },
  { name: "Zone 10", value: "$426" },
];

const zoneStations = [
  { name: "Zone 1A", value: "South Station, North Station, Back Bay, Porter" },
  { name: "Zone 1", value: "Quincy Center, Newtonville, Belmont, Hyde Park" },
  { name: "Zone 2", value: "Braintree, Waltham, Reading, Route 128" },
  { name: "Zone 3", value: "Salem, Norwood Central, Wellesley Square" },
  { name: "Zone 4", value: "Beverly, Brockton, Natick Center, Foxboro" },
  { name: "Zone 5", value: "Andover, Concord, Framingham" },
  { name: "Zone 6", value: "Lowell, Lawrence, Franklin, Greenbush" },
  { name: "Zone 7", value: "Haverhill, Gloucester, Attleboro" },
  { name: "Zone 8", value: "Worcester, Providence, Fitchburg, Newburyport" },
  { name: "Zone 9", value: "TF Green Airport" },
  { name: "Zone 10", value: "Wickford Junction" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        MBTA Commuter Rail fares depend on fare zones. There are 11, from
        Zone 1A in Boston out to Zone 10 in Rhode Island. A one way ride costs
        $2.40 inside Zone 1A and up to $13.25 to Zone 10. Monthly passes run
        from $90 to $426, and a $10 pass covers unlimited rides on every line
        all weekend.
      </p>

      <h2 id="at-a-glance">MBTA Commuter Rail fares at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <p>
        The Commuter Rail has 143 stations. In Boston every line ends at North
        Station or South Station. Lines heading north leave from North
        Station and lines heading south leave from South Station. Of the two
        heading west, the Worcester line leaves from South Station and the
        Fitchburg line from North Station.
      </p>
      <p>
        Riding has grown in 2026. In September the Commuter Rail carried
        116,374 rides on an average weekday, about 15% more than in September
        2025 and the most since early 2020. That was during a summer promotion,
        extended through the fall, that cut monthly passes to half price. Our look at{" "}
        <Link href="/mbta-ridership-by-year">MBTA ridership by year</Link>{" "}
        has the rest of the system.
      </p>

      <h2 id="zones">How MBTA Commuter Rail zones&nbsp;work</h2>
      <p>
        Most stations in central Boston and the cities next to it are in Zone
        1A. A few stations farther out in Boston are not. Hyde Park, Roslindale
        Village and West Roxbury are in Zone 1, and Readville is in Zone 2.
        Each zone after 1A is farther from downtown. The farthest stations, such as
        Worcester, Fitchburg, Providence and Newburyport, are in Zone 8, and
        two Rhode Island stations are in Zones 9 and 10. Our list of the{" "}
        <Link href="/longest-mbta-routes-lines">longest MBTA routes</Link>{" "}
        has how far each line runs.
      </p>
      <ul>
        <li>
          <strong>If your trip starts or ends in Zone 1A</strong>, you pay
          the fare for the zone of the other station. A ride from Concord in
          Zone 5 to North Station is a Zone 5 fare, and so is the ride back.
        </li>
        <li>
          <strong>If neither station is in Zone 1A</strong>, you pay an
          interzone fare instead, based on how many zones you pass through,
          counting both ends. Concord in Zone 5 to Fitchburg in Zone 8 covers
          four zones, so it&rsquo;s an Interzone 4 fare, $4.25. Interzone
          fares run from $2.75 for one zone to $7.25 for ten.
        </li>
      </ul>

      <h2 id="fares">Commuter Rail fares by&nbsp;zone</h2>
      <p>These are one way fares to or from Zone 1A.</p>
      <DataTable columns={["Zone", "One way"]} rows={zoneFares} />
      <p>
        Riders 65 and older,
        people with disabilities or a Medicare card, middle and high school
        students with a student pass, and riders on some state assistance
        programs pay about half the one way fare. Children 11 and under ride
        free.
      </p>

      <h2 id="passes">Monthly passes and the $10 weekend&nbsp;pass</h2>
      <DataTable columns={["Monthly pass", "Price"]} rows={monthlyPasses} />
      <p>
        A monthly pass bought at a ticket window or fare machine also works
        on the subway, buses and ferries. The same pass in the mTicket app
        costs $10 less but doesn&rsquo;t work on the subway or buses.
        Interzone monthly passes don&rsquo;t cover the subway or ferries.
      </p>
      <p>
        The $10 Weekend Pass covers unlimited rides on every line and zone on
        a Saturday and Sunday. On most holiday weekends a $10 Holiday Weekend
        Pass covers the whole long weekend instead, so check which weekends have
        one. Neither covers event trains or the CapeFLYER.
      </p>

      <h2 id="stations">Which zone is my station&nbsp;in?</h2>
      <p>These are some of the stations in each zone.</p>
      <DataTable columns={["Zone", "Stations"]} rows={zoneStations} />
      <p>
        Zone 1A has 20 stations in Boston and nearby cities, including
        subway
        stations like Forest Hills, JFK/UMass, Malden Center and Oak Grove.
        A Commuter Rail ride between two of them costs the same $2.40 as the
        subway.
      </p>

      <h2 id="buying">How to buy Commuter Rail&nbsp;tickets</h2>
      <ul>
        <li>
          <strong>The mTicket app</strong> sells one way, round trip, monthly
          and five day Flex Passes for every zone, and it&rsquo;s the only place
          to buy tickets for event trains, like the ones to{" "}
          <Link href="/mbta-fenway-td-garden-gillette">
            Gillette Stadium
          </Link>
          .
        </li>
        <li>
          <strong>Fare machines</strong> in subway stations and some Commuter
          Rail stations sell CharlieTickets and passes.
        </li>
        <li>
          <strong>Ticket windows</strong> at North Station, South Station and
          Back Bay sell tickets for every zone.
        </li>
        <li>
          <strong>On the train</strong> you can buy from the conductor with
          cash or a card. There may be a $3 fee if your station sold tickets.
        </li>
      </ul>
      <p>
        Most Commuter Rail trips don&rsquo;t take a regular CharlieCard. You can
        tap one for rides within Zone 1A on the Fairmount Line, and a card
        printed with a monthly Commuter Rail pass works on any train up to
        its zone.
      </p>
      <p>
        Commuter Rail rides count in <Link href="/">Transit Stats</Link> too, so a trip in from the
        suburbs adds to your distance and CO₂ saved. Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        covers the subway fares and passes.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/fares/commuter-rail-fares/zones"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Commuter Rail Fare Zones
          </a>{" "}
          (zone and interzone fares and monthly passes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/commuter-rail-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Commuter Rail Fares
          </a>{" "}
          (ways to pay, CharlieCards and the half price monthly pass promotion)
        </li>
        <li>
          <a
            href="https://www.mbta.com/guides/commuter-rail-guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Commuter Rail Guide
          </a>{" "}
          (North and South Station, zones, tickets and passes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/10-commuter-rail-weekend-and-holiday-passes"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, $10 Commuter Rail Weekend and Holiday Passes
          </a>{" "}
          (the weekend and holiday passes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (stations and their zones)
        </li>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/2048258a18354256a650d41f8fe4532c"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, Monthly Ridership By Mode and Line
          </a>{" "}
          (average weekday Commuter Rail rides)
        </li>
      </ul>
    </>
  );
}
