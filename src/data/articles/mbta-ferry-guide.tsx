import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Routes, their stops and which run on a weekday and a Saturday in early
// December are from the MBTA's own data (its V3 API, schedules for December
// 2 and 5, 2026). Seasons, docks, hours, fares, passes, paying and bikes are
// from mbta.com, read in December 2026. Ridership is the MBTA's monthly
// ridership by mode (its open data portal), average weekday ferry rides.
const glance = [
  { value: "8", label: "MBTA ferry routes" },
  { value: "$2.40", label: "Fare inside the inner harbor" },
  { value: "$9.75", label: "Fare to Hingham or Hull" },
  { value: "8,236", label: "Rides on an average weekday in July 2026" },
];

const ferryFares = [
  { name: "Inner harbor, Zone 1A", value: "$2.40" },
  { name: "Winthrop or Quincy", value: "$6.50" },
  { name: "Lynn", value: "$7.00" },
  { name: "Hingham or Hull", value: "$9.75" },
];

const monthlyPasses = [
  { name: "Inner harbor, Zone 1A", value: "$90" },
  { name: "Winthrop or Quincy", value: "$214" },
  { name: "Lynn", value: "$232" },
  { name: "Hingham or Hull", value: "$319" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The MBTA runs eight ferry routes across Boston Harbor, from downtown
        to Charlestown, East Boston, Logan Airport, the Seaport, Winthrop,
        Quincy, Lynn, Hingham and Hull. A trip inside the inner harbor costs
        $2.40, the same as the subway. Trips farther out cost $6.50 to $9.75.
        Four routes run all year, and four run from spring to fall.
      </p>

      <h2 id="at-a-glance">MBTA ferries at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <p>
        Ferry riding swings with the seasons. In July 2026 the boats carried
        8,236 rides on an average weekday. In January 2026 they carried 2,921.
      </p>

      <h2 id="routes">The eight MBTA ferry&nbsp;routes</h2>
      <p>These four run all year.</p>
      <ul>
        <li>
          <strong>F1 Hingham</strong> runs between Hingham and Rowes Wharf
          downtown, with no stops between.
        </li>
        <li>
          <strong>F2H Hingham and Hull</strong> runs between Hingham, Hull,
          the Logan Airport Ferry Terminal and Long Wharf.
        </li>
        <li>
          <strong>F4 Charlestown</strong> runs between the Charlestown Navy
          Yard and Long Wharf.
        </li>
        <li>
          <strong>F10 Harbor Loop</strong> runs between Lovejoy Wharf by North
          Station, the Aquarium, Commonwealth Pier in the Seaport and the
          Logan Airport Ferry Terminal.
        </li>
      </ul>
      <p>These four run from spring to fall.</p>
      <ul>
        <li>
          <strong>F3 East Boston</strong> runs between Lewis Mall in East
          Boston and Long Wharf.
        </li>
        <li>
          <strong>F5 Lynn</strong> runs between Lynn and Long Wharf.
        </li>
        <li>
          <strong>F6 Winthrop</strong> runs between Winthrop, Logan, the
          Aquarium and Fan Pier in the Seaport.
        </li>
        <li>
          <strong>F7 Quincy</strong> runs between Squantum Point in Quincy,
          Fan Pier in the Seaport, the Aquarium and Logan.
        </li>
      </ul>
      <p>
        In early December 2026 all eight still have weekday trips, but on
        Saturdays only the East Boston and Charlestown boats run. Check the
        schedule for the day you ride, especially in winter and on weekends.
      </p>

      <h2 id="docks">Where the ferries leave from&nbsp;downtown</h2>
      <p>
        There are five MBTA ferry docks near downtown, along Atlantic Avenue,
        the Harborwalk and North Station.
      </p>
      <ul>
        <li>
          <strong>Long Wharf (South)</strong>, on the south side of the
          Marriott Long Wharf hotel, for Charlestown.
        </li>
        <li>
          <strong>Long Wharf (North)</strong>, on the north side of the same
          hotel, for Logan, Hingham, Hull, Lynn and East Boston.
        </li>
        <li>
          <strong>Lovejoy Wharf</strong>, next to North Station, for the
          Harbor Loop.
        </li>
        <li>
          <strong>Central Wharf</strong>, on the south side of the New England
          Aquarium, for Winthrop, Quincy and the Harbor Loop.
        </li>
        <li>
          <strong>Rowes Wharf</strong>, the southernmost along Atlantic
          Avenue, for the direct boats to Hingham.
        </li>
      </ul>
      <p>
        In early December 2026 weekday boats run from about twenty to 6
        in the morning to a little before 11 at night, most often in the morning and
        afternoon rush. On weekends the two boats that run go from about 9
        a.m. to 9 p.m.
      </p>

      <h2 id="fares">MBTA ferry fares and&nbsp;passes</h2>
      <p>
        Fares depend on how far you go. A trip that stays inside the inner
        harbor costs $2.40, and the Charlestown, East Boston and Harbor Loop
        boats never leave it. Trips to Winthrop, Quincy, Lynn, Hingham and Hull
        cost more.
      </p>
      <DataTable columns={["One way trip", "Fare"]} rows={ferryFares} />
      <DataTable columns={["Monthly pass", "Price"]} rows={monthlyPasses} />
      <p>
        If you ride an outer harbor boat only between inner harbor stops,
        such as Logan to Long Wharf, you pay the $2.40 inner harbor fare.
        Reduced fares are about half price.
      </p>
      <p>
        Since September 1, 2026 the MBTA has been trying out a new transfer
        rule. Within two hours of your first tap you can change between
        ferries, the subway and buses and pay only the fare of the most
        expensive ride, as long as you pay with the same contactless card or
        phone throughout. mTickets and paper ferry tickets don&rsquo;t include
        transfers.
      </p>

      <h2 id="paying">How to pay for the&nbsp;ferry</h2>
      <ul>
        <li>
          <strong>Contactless.</strong> Tap a bank card, phone or watch.
        </li>
        <li>
          <strong>The mTicket app</strong> sells one way, round trip and
          monthly ferry tickets for every route. Monthly passes in the app
          cost $10 less, and a ticket lasts three hours once you activate it.
        </li>
        <li>
          <strong>Paper tickets</strong> are sold at ticket booths and on
          board, except on the East Boston and direct Hingham boats.
        </li>
        <li>
          <strong>Cash</strong> works on every route except the East Boston
          boat and the direct Hingham to Rowes Wharf boat.
        </li>
      </ul>
      <p>
        A CharlieCard doesn&rsquo;t work on the ferry. Zone 1A CharlieTicket
        passes cover any trip inside the inner harbor.
      </p>

      <h2 id="riding">Bikes and riding the&nbsp;ferry</h2>
      <p>
        You can bring a bike or scooter on board if the captain allows it.
        Walk or carry it at all times.
      </p>
      <p>
        Ferry rides count in <Link href="/">Transit Stats</Link> like any other trip. They add to your
        rides and distance, but not to your CO₂ saved.
      </p>
      <p>
        Several ferries stop at the Logan Airport Ferry Terminal. Our guide
        to{" "}
        <Link href="/mbta-logan-airport">getting to Logan on the T</Link>{" "}
        covers that trip, and our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        covers the trains near each dock.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/guides/ferry-guide"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Beginner&rsquo;s Guide to the Ferry
          </a>{" "}
          (routes, seasons, docks, hours and bikes)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/ferry-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Ferry Fares
          </a>{" "}
          (fares, passes, paying and transfers)
        </li>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (routes, stops and December service)
        </li>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/2048258a18354256a650d41f8fe4532c"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, Monthly Ridership By Mode and Line
          </a>{" "}
          (average weekday ferry rides)
        </li>
      </ul>
    </>
  );
}
