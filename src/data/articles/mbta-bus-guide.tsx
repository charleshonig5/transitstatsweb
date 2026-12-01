import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Routes, stops, the MBTA's route labels, Silver Line ends, route lengths
// (each route's main path, the one most of its trips in each direction take,
// and the longer of the two directions),
// midday frequency and first and last trips are computed from the MBTA's own
// data (its V3 API: bus routes, stops, typical route shapes, and the
// schedules for Wednesday, December 2, 2026). Ridership is the MBTA's
// monthly ridership by mode (its open data portal, NTD reporting), average
// weekday rides for all buses including the Silver Line, weighted by
// weekdays across 2025. Fares, passes, transfers, express routes, how to pay
// and ride, bikes and accessibility are from mbta.com, and the fare free
// routes from the City of Boston, read in December 2026.
const systemStats = [
  { value: "150", label: "Bus routes, Silver Line included" },
  { value: "6,876", label: "Bus stops" },
  { value: "303,108", label: "Rides on an average weekday in 2025" },
  { value: "$1.70", label: "Fare for one bus ride" },
];

const passPrices = [
  { name: "1-Day pass", value: "$11" },
  { name: "7-Day pass", value: "$22.50" },
  { name: "Monthly Local Bus Pass", value: "$55" },
  { name: "Monthly LinkPass", value: "$90" },
];

const longestRoutes = [
  { name: "354 State Street to North Burlington", value: "19 mi" },
  { name: "76 Alewife to Lincoln Lab via Hanscom", value: "16.3 mi" },
  { name: "450 Salem Depot to Haymarket", value: "15.6 mi" },
  { name: "350 North Burlington to Alewife", value: "15.1 mi" },
  { name: "505 Waltham Center to downtown Boston", value: "14.6 mi" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The MBTA runs 150 bus routes in Boston and the cities and towns around
        it, with 6,876 stops. A ride costs $1.70 with a CharlieCard,
        contactless card, phone or cash, and the 23, 28 and 29 are free for
        everyone through the end of 2026. On an average weekday in 2025
        people took 303,108 rides on MBTA buses.
      </p>

      <h2 id="system">How big is the MBTA bus&nbsp;system?</h2>
      <StatGrid stats={systemStats} />
      <p>
        MBTA buses reach well past the city, out to places like Burlington,
        Walpole, Salem and Hull. You can change from them to the subway,
        Commuter Rail and other buses.
      </p>
      <p>
        Bus riding has picked up in 2026. From January to October MBTA buses
        carried 323,828 rides on an average weekday, up from 305,608 in the
        same months of 2025.
      </p>
      <p>
        That 303,108 counts every MBTA bus, the Silver Line included. On its
        own the Silver Line carried 30,823 rides on an average weekday in
        2025.
      </p>

      <h2 id="types">Local, frequent and express&nbsp;buses</h2>
      <p>
        The MBTA labels each route, and the label tells you roughly how often
        a bus comes.
      </p>
      <ul>
        <li>
          <strong>Frequent Bus</strong> routes come most often. On a weekday
          between 10 a.m. and 3 p.m. a bus comes about every 15 minutes or
          better on all of them but one. The 111 between Woodlawn and
          Haymarket and the SL1 to Logan come most often, about every 7 to 8
          minutes.
        </li>
        <li>
          <strong>Local Bus</strong> routes make up most of the system, 102 of
          the 150. They come less often, and some run five or six days a week
          rather than seven. A few smaller groups cover commuter, coverage and
          supplemental routes.
        </li>
      </ul>
      <p>
        The 19 numbered Frequent Bus routes are the 1, 9, 15, 22, 23, 28, 31,
        32, 39, 57, 66, 71, 73, 77, 104, 109, 110, 111 and 116. All six Silver
        Line routes are in the group too.
      </p>
      <p>
        Express buses are a separate list on the MBTA&rsquo;s fare page. They
        run from the suburbs into downtown Boston with few stops on the way.
        There are seven, the 354, 426, 428, 450, 501, 504 and 505.
      </p>

      <h2 id="silver-line">How the Silver Line&nbsp;works</h2>
      <p>
        The Silver Line is a bus, even though it shows up on the subway map.
        Parts of it run in their own lanes or tunnels, and some of its
        underground stops have fare gates like a subway station.
      </p>
      <ul>
        <li>
          <strong>SL1</strong> runs between South Station and every Logan
          Airport terminal, and it is free from the airport. Our guide to{" "}
          <Link href="/mbta-logan-airport">getting to Logan on the T</Link>{" "}
          has the details.
        </li>
        <li>
          <strong>SL2</strong> runs between South Station and the Design
          Center.
        </li>
        <li>
          <strong>SL3</strong> runs between South Station and Chelsea, with a
          stop at the Blue Line&rsquo;s Airport station.
        </li>
        <li>
          <strong>SL4</strong> runs between Nubian Station and South Station,
          and <strong>SL5</strong> between Nubian Station and Temple Place
          downtown.
        </li>
        <li>
          <strong>SLW</strong> is a short shuttle between South Station and
          Silver Line Way.
        </li>
      </ul>
      <p>
        The SL1, SL2 and SL3 charge the subway fare, $2.40. The SL4 and SL5
        charge the bus fare, $1.70. Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        covers the trains they connect to.
      </p>

      <h2 id="riding">How to ride an MBTA&nbsp;bus</h2>
      <ol>
        <li>
          <strong>Wait by the bus stop sign.</strong> MBTA stops have a white,
          black, red and yellow sign with a big T and the routes that stop
          there. Stand where the driver can see you.
        </li>
        <li>
          <strong>Check the route number.</strong> The front and side of the
          bus show the route and where it&rsquo;s going.
        </li>
        <li>
          <strong>Pay when you get on.</strong> At the front, tap a CharlieCard
          or CharlieTicket on the fare box or put cash in it. You can also
          tap a contactless card, phone or watch on the Charlie reader as you
          get on. One
          long beep on the fare box means you paid.
        </li>
        <li>
          <strong>Ask for your stop.</strong> Press the yellow or gray strip
          by the windows or a red Stop button on a pole. The next stop is
          announced and shown on a screen at the front.
        </li>
      </ol>
      <p>
        On a few routes there are flag stops instead of fixed ones. Wave so
        the driver sees you, and the bus stops wherever it&rsquo;s safe.
      </p>

      <h2 id="fares">MBTA bus fares and how to&nbsp;pay</h2>
      <p>
        One bus ride costs $1.70 with a CharlieCard, a CharlieTicket, a
        contactless card or phone, or cash. With a reduced fare card it costs
        $0.85, and children 11 and under ride free. Since September 1, 2026
        express buses have cost the same as local ones, as a pilot.
      </p>
      <p>
        The MBTA is also trying out a new transfer rule. Within two hours of
        your first tap you can change between buses, the subway and ferries
        as often as you like and pay only the fare of the most expensive ride.
        Pay the same way the whole trip. Cash and stored value CharlieTickets
        don&rsquo;t get transfers.
      </p>
      <p>
        Routes 23, 28 and 29 are free for everyone through December 31, 2026.
        You can get on at any door. The free fares end after December 31
        unless the City of Boston extends them, so check before you ride in
        2027.
      </p>
      <DataTable columns={["Pass", "Price"]} rows={passPrices} />
      <p>
        The 1-Day and 7-Day passes and the Monthly LinkPass also cover the
        subway. The Monthly Local Bus Pass covers local and express buses and
        the SL4 and SL5, but not the subway or the SL1, SL2 and SL3.
      </p>

      <h2 id="hours">When MBTA buses&nbsp;run</h2>
      <p>
        Each route has its own schedule. Many run from about 5 a.m. to around
        1 a.m., some stop much earlier in the evening, and a few run later.
        For the next bus at your stop, the Arrivals tab in{" "}
        <Link href="/">Transit Stats</Link> shows live times, and the app is free.
      </p>
      <p>
        No MBTA bus runs all night, but the 28 comes closest. From Monday to
        Thursday its last trip leaves a little after 2 a.m. and its first one
        leaves at 3 a.m. The 23, 57 and 111 also have trips leaving after 2
        a.m. on those nights, and more routes run past 2 a.m. on Friday and
        Saturday nights. We list the last trains and buses in{" "}
        <Link href="/does-mbta-run-24-hours">does the MBTA run 24 hours</Link>
        .
      </p>
      <p>
        Times printed with a w on a paper schedule are buses that wait at a T
        station for the last train to come in before they leave.
      </p>

      <h2 id="bikes">Bikes, strollers and&nbsp;wheelchairs</h2>
      <p>
        Every MBTA bus is accessible. If a stop has a barrier, the driver has
        to find a safe place for you to get on. Priority seats are near the
        front.
      </p>
      <p>
        Buses that aren&rsquo;t electric have a rack on the front for two
        bikes. Tell the driver before you load yours. A folding bike can come
        on board if it is fully folded.
      </p>

      <h2 id="longest">The longest MBTA bus&nbsp;routes</h2>
      <p>
        The longest is the 354 express, about 19 miles from State Street
        downtown to North Burlington. The shortest is the SLW, about 1.2 miles
        between South Station and Silver Line Way. Each length follows the
        path most of a route&rsquo;s trips take. Our list of the{" "}
        <Link href="/longest-mbta-routes-lines">longest MBTA routes</Link>{" "}
        ranks the subway and Commuter Rail too.
      </p>
      <DataTable columns={["Route", "Length"]} rows={longestRoutes} />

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
          (routes, stops, route groups, Silver Line ends, route lengths,
          frequency and hours)
        </li>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/2048258a18354256a650d41f8fe4532c"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, Monthly Ridership By Mode and Line
          </a>{" "}
          (average weekday bus and Silver Line rides)
        </li>
        <li>
          <a
            href="https://www.mbta.com/guides/bus-guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Beginner&rsquo;s Guide to the Bus
          </a>{" "}
          (where buses go, hours, the Silver Line, paying, stops, bikes and
          accessibility)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/bus-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Bus Fares
          </a>{" "}
          (fares, express routes and transfers)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Fares Overview
          </a>{" "}
          (children&rsquo;s fares)
        </li>
        <li>
          <a
            href="https://www.mbta.com/bikes/using-bus-bike-racks"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Using bus bike racks
          </a>{" "}
          (bike racks)
        </li>
        <li>
          <a
            href="https://www.boston.gov/departments/transportation/free-route-23-28-and-29-bus-program"
            target="_blank"
            rel="noopener noreferrer"
          >
            City of Boston, Free Route 23, 28, and 29 Bus Program
          </a>{" "}
          (the fare free routes)
        </li>
      </ul>
    </>
  );
}
