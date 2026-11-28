import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Counts and 2025 ridership are the CTA's own (Facts at a Glance, updated
// March 2026). Route names, the letters on them and each route's hours are
// from the CTA's route list and route pages. The 22 Express routes are our
// count of that list. Fares are from the CTA's fare chart, effective February
// 20, 2023. Frequent Network routes are from the CTA's page for it. The share
// of rides on buses is our arithmetic: 199.6 million of 338.0 million. All
// read in November 2026.
const systemStats = [
  { value: "127", label: "Bus routes" },
  { value: "10,667", label: "Bus stops" },
  { value: "621,159", label: "Rides on an average weekday in 2025" },
  { value: "$2.25", label: "Fare with a tapped card or phone" },
];

const passPrices = [
  { name: "1-Day pass", value: "$5" },
  { name: "3-Day pass", value: "$15" },
  { name: "7-Day pass", value: "$20" },
  { name: "30-Day pass", value: "$75" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The CTA runs 127 bus routes across Chicago and into nearby suburbs,
        with 2,012 buses and 10,667 stops. A ride costs $2.25 when you tap a
        Ventra card, a bank card or your phone, and $2.50 in cash. Buses carry
        more people than the L does. In 2025 people took 199.6 million rides on them, about 59% of the CTA&rsquo;s total.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        CTA trip, bus rides included.
      </p>

      <h2 id="system">How big is the CTA bus&nbsp;system?</h2>
      <StatGrid stats={systemStats} />
      <p>
        CTA buses make about 18,911 trips a day and cover 1,526 miles of
        routes. The CTA says most routes run every day through late evening,
        with a bus every 10 to 20 minutes.
      </p>
      <p>
        The CTA serves Chicago and 35 suburbs. Pace runs the suburban buses, on routes numbered 208 and up. A Ventra card works on both.
      </p>

      <h2 id="route-numbers">How CTA bus route numbers&nbsp;work</h2>
      <p>
        Routes are numbered from 1 to 206, and each one has a name. Usually
        it&rsquo;s the street the bus runs on. The 9 is Ashland, the 49 is
        Western and the 77 is Belmont.
      </p>
      <p>
        On the South Side a lot of routes carry the number of their street.
        The 47 runs on 47th and the 79 on 79th.
      </p>
      <p>Some routes have a letter in the number.</p>
      <ul>
        <li>
          <strong>An X in front</strong> means express. The X9 Ashland Express and the X49
          Western Express follow the 9 and the 49 with fewer stops. The X
          routes run only in weekday rush periods.
        </li>
        <li>
          <strong>The J14</strong> is the Jeffery Jump. It makes no stops between 67th/Jeffery
          and the Museum Campus, and it runs every day.
        </li>
        <li>
          <strong>The N5</strong> is the South Shore Night Bus. It runs only overnight.
        </li>
        <li>
          <strong>A letter after the number</strong> is a separate route, often one that covers
          another stretch of the same street. The 49B North Western runs on
          Western from the Brown Line up to Howard Street. The 8A South Halsted runs from 79th down Halsted to 119th, and on some trips to 127th.
        </li>
      </ul>
      <p>
        Twenty-two routes have Express in their name, and only three of them
        use the X. The rest are plain numbers, like the 147 Outer DuSable Lake
        Shore Express, which makes no stops between Foster/Marine and
        Michigan/Delaware.
      </p>

      <h2 id="riding">How to ride a CTA&nbsp;bus</h2>
      <ol>
        <li>
          <strong>Wait at a bus stop sign</strong>, where the driver can see you. Stops are
          usually one or two blocks apart, and buses only stop at marked ones.
          Evanston is the exception. There you can wait at any corner on the
          route and flag the bus.
        </li>
        <li>
          <strong>Read the sign on the front of the bus.</strong> It shows the route number,
          the name and where that bus is going. Some stops have several
          routes, and some buses turn back before the end of the line. The bus
          also says its route and destination out loud when the doors open.
        </li>
        <li>
          <strong>Get on at the front</strong> and pay as you board.
        </li>
        <li>
          <strong>Listen for your stop.</strong> The bus announces each one and shows it on a
          sign inside. To get off, pull the cord that runs above the windows or
          press a stop button.
        </li>
        <li>
          <strong>Leave by the back door</strong> if you can. People getting on use the front.
        </li>
      </ol>

      <h2 id="fares">CTA bus fares and how to&nbsp;pay</h2>
      <p>
        The fare is $2.25. Touch a Ventra card, a contactless bank card or
        your phone to the reader as you get on.
      </p>
      <p>
        You can pay cash too. The cash fare is $2.50, and you need exact change because the farebox gives none back. It takes $1 bills and most coins.
      </p>
      <p>
        Tapping gets you transfers. Tap the same card or phone again within two
        hours and up to two more rides are free, on a bus or a train. Cash
        doesn&rsquo;t come with a transfer.
      </p>
      <p>
        Passes cover unlimited rides on CTA buses and trains and on Pace,
        starting from the first tap.
      </p>
      <DataTable columns={["Pass", "Price"]} rows={passPrices} />
      <p>
        Children under 7 ride free with a paying adult. Children 7 to 11 pay a
        reduced fare of $1.10. Tell the driver before you tap so the reader
        charges the lower fare.
      </p>
      <p>
        One card can pay for a group. Tell the driver how many people
        you&rsquo;re paying for, up to six besides yourself.
      </p>

      <h2 id="tracker">How to see when the next bus is&nbsp;coming</h2>
      <p>
        Open the Arrivals tab in <Link href="/">Transit Stats</Link>. It shows
        live arrival times for CTA bus stops and train stations and keeps the
        stops you use most in one place. The app is free.
      </p>
      <p>
        Those times come from the CTA&rsquo;s Bus Tracker, which gives
        estimated arrivals for stops across the system. You can also get them
        straight from the CTA.
      </p>
      <ul>
        <li>
          <strong>On the web</strong>, at ctabustracker.com
        </li>
        <li>
          <strong>By text message.</strong> Send the word ctabus and your stop number to 41411.
          The stop number is printed at the bottom of the bus stop sign.
        </li>
        <li>
          <strong>In the Ventra app</strong>, which uses the same data
        </li>
      </ul>
      <p>
        The times are based on where the bus is, using GPS. When a trip
        hasn&rsquo;t started yet, Bus Tracker falls back on the schedule. A bus
        that leaves its route for a detour drops out of the tracker until
        it&rsquo;s back on route. That is one reason a bus can drop off the
        list.
      </p>
      <p>
        We compared the other apps that show arrivals in{" "}
        <Link href="/best-cta-apps">the best CTA apps</Link>.
      </p>

      <h2 id="frequent">CTA buses that come every 10&nbsp;minutes</h2>
      <p>
        The CTA calls these routes its Frequent Network. A bus comes every 10
        minutes or sooner from 6 a.m. to 9 p.m. on weekdays and from 9 a.m. to
        9 p.m. on weekends.
      </p>
      <p>The network has 23 routes.</p>
      <ul>
        <li>4 Cottage Grove</li>
        <li>9 Ashland</li>
        <li>12 Roosevelt</li>
        <li>J14 Jeffery Jump</li>
        <li>20 Madison</li>
        <li>34 South Michigan</li>
        <li>35 31st/35th</li>
        <li>47 47th</li>
        <li>49 Western</li>
        <li>53 Pulaski</li>
        <li>54 Cicero</li>
        <li>55 Garfield</li>
        <li>60 Blue Island/26th</li>
        <li>63 63rd</li>
        <li>66 Chicago</li>
        <li>72 North</li>
        <li>74 Fullerton</li>
        <li>77 Belmont</li>
        <li>79 79th</li>
        <li>81 Lawrence</li>
        <li>82 Kimball-Homan</li>
        <li>85 Central</li>
        <li>95 95th</li>
      </ul>
      <p>
        The 8 Halsted makes it 24 in December 2026.
      </p>

      <h2 id="owl">CTA buses that run&nbsp;overnight</h2>
      <p>
        Seventeen routes have overnight service, which the CTA calls Owl. Six of them run their regular route at all times. Those are the 20 Madison,
        22 Clark, 34 South Michigan, 49 Western, 63 63rd and 81 Lawrence.
      </p>
      <p>
        Most of the others cover a shorter stretch at night, and the N5 runs only at night. We go through all 17 in{" "}
        <Link href="/which-cta-lines-run-24-hours">
          which CTA lines run 24 hours
        </Link>
        .
      </p>

      <h2 id="bikes">Bikes, strollers and&nbsp;wheelchairs</h2>
      <p>
        Every CTA bus has a bike rack on the front. Tell the driver
        you&rsquo;re loading a bike, lower the rack, set the bike in and pull
        the support arm over the front wheel. The rush hour ban on bikes
        applies to trains only, so the rack is open all day. Folding bikes can
        come inside at any time. Divvy bikes aren&rsquo;t allowed on the CTA.
      </p>
      <p>
        Every CTA bus is accessible. You can ask the driver to put out the
        ramp, and each bus has spaces for wheelchairs.
      </p>
      <p>
        Open strollers are welcome. If the bus fills up, the driver may ask
        you to fold yours.
      </p>

      <h2 id="busiest">The busiest and longest CTA bus&nbsp;routes</h2>
      <p>
        Of all CTA bus routes, the 9 Ashland carried the most riders from January through August 2026, with 4,271,150 rides. The 53 Pulaski and the 79 79th were next. The top
        ten are in{" "}
        <Link href="/busiest-cta-stations-bus-routes">
          the busiest CTA stations and bus routes
        </Link>
        .
      </p>
      <p>
        The longest CTA bus route is the 26 South Shore Express, at about 18.9 miles each way. It runs on weekdays only. Our measurements are in{" "}
        <Link href="/longest-cta-bus-routes-train-lines">
          the longest CTA bus routes and train lines
        </Link>
        .
      </p>
      <p>
        Through October 2026 the route Transit Stats riders logged most was the 77 Belmont, with 1,712 rides. The rest
        of that list is in{" "}
        <Link href="/most-popular-cta-stops-lines">
          Chicago&rsquo;s most popular CTA stops and lines
        </Link>
        .
      </p>
      <p>
        Transit Stats is free. It logs each bus and train ride you take, with
        the route, the stops and the distance. If you ride trains as well, we
        wrote{" "}
        <Link href="/chicago-l-train-lines">
          a guide to the Chicago L
        </Link>{" "}
        too.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.transitchicago.com/facts/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Facts at a Glance
          </a>{" "}
          (routes, buses, stops, trips and 2025 ridership)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/schedules/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Schedules and Route Info
          </a>{" "}
          (the route list, with each route&rsquo;s page, stops and hours)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/riding-the-bus/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, How to ride the bus
          </a>{" "}
          (stops, signs, getting on and off)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/fares/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Fares
          </a>{" "}
          (fares, the cash fare, transfers and passes)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/pay-for-your-fare/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, How to pay for your fare
          </a>{" "}
          (paying cash on the bus and paying for a group)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/reduced-fare-programs/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Reduced fare and free ride programs
          </a>{" "}
          (children&rsquo;s fares)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/trackerexplained/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Bus and Train trackers explained
          </a>{" "}
          (how the estimates are made and why a bus can disappear)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/bus-tracker-by-text/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, How to use Bus Tracker by text
          </a>{" "}
          (the number to text and where to find a stop number)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/frequent/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Frequent Network
          </a>{" "}
          (the routes and their hours)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/bikeandride/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Bike and ride
          </a>{" "}
          (bike racks on buses)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/for-parents-with-children/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Info for parents with children
          </a>{" "}
          (strollers and paying for children)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/regional-connections/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Regional connections
          </a>{" "}
          (route numbers for the CTA and Pace)
        </li>
      </ul>
    </>
  );
}
