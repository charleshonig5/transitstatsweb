import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Counts, track miles, opening dates and 2025 ridership are the CTA's own
// (Facts at a Glance, updated March 2026). Where each line runs, the direction
// it takes around the Loop and the State/Lake closure are from the CTA's line
// pages. Fares are from its fare chart, effective February 20, 2023. Stations
// per line are our count of the CTA's line pages, with a station counted once
// for every line that stops there. All read in November 2026.
const systemStats = [
  { value: "8", label: "Train lines, each named for a color" },
  { value: "146", label: "Stations counted by the CTA" },
  { value: "224.1 mi", label: "Track the trains run on" },
  { value: "$2.50", label: "Regular fare for one ride" },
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
        The L is Chicago&rsquo;s train system, run by the CTA. It has eight
        lines, each named for a color, and 146 stations in the city and nearby
        suburbs. A ride costs $2.50 wherever you get on, except at
        O&rsquo;Hare, where it costs $5. The Red and Blue Lines run 24 hours a day. The other six stop overnight.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> so riders can log every
        CTA trip. Through October 2026 the Red Line was the one they logged most.
      </p>

      <h2 id="the-l">What is the Chicago&nbsp;L?</h2>
      <StatGrid stats={systemStats} />
      <p>
        L is short for elevated, after the tracks built above the street.
        Chicago&rsquo;s first rail line opened on June 6, 1892. The CTA treats L as the official name now and writes it with quote marks, as the &lsquo;L&rsquo;.
      </p>
      <p>
        A lot of it still runs above the street. The CTA counts 35.8 miles of
        elevated structure, 35 miles at ground level, 20.6 miles on embankments
        and 11.4 miles of subway. It also counts 224.1 miles of track.
      </p>
      <p>
        On an average weekday in 2025 people took 421,346 rides on the L. The
        trains make about 2,374 trips a day.
      </p>
      <p>
        The lines have been named for colors since February 21, 1993. The Pink Line is the newest of the eight. It began service on June 25, 2006.
      </p>

      <h2 id="lines">The eight CTA L lines and their&nbsp;routes</h2>
      <p>
        Six of the eight run downtown all day. The Purple Line gets there only
        in weekday rush periods, and the Yellow Line never does.
      </p>
      <ul>
        <li>
          <strong>The Red Line</strong> runs between Howard on the North Side and 95th/Dan Ryan
          on the South Side, through a subway downtown. It has 33 stations and runs at all times.
        </li>
        <li>
          <strong>The Blue Line</strong> runs between O&rsquo;Hare airport and Forest Park,
          through its own downtown subway. Like the Red Line, it has 33
          stations and runs at all times.
        </li>
        <li>
          <strong>The Brown Line</strong> runs between Kimball and downtown, where it circles
          the Loop. It has 27 stations.
        </li>
        <li>
          <strong>The Green Line</strong> starts at Harlem/Lake, on the edge of Oak Park and
          Forest Park, crosses downtown and splits on the South Side. One
          branch ends at Ashland/63rd and the other at Cottage Grove. It has 31
          stations.
        </li>
        <li>
          <strong>The Orange Line</strong> runs between Midway airport and the Loop, through the
          Southwest Side. It has 16 stations.
        </li>
        <li>
          <strong>The Pink Line</strong> runs between 54th/Cermak in Cicero and the Loop. It has
          22 stations.
        </li>
        <li>
          <strong>The Purple Line</strong> runs between Linden in Wilmette and Howard, through
          Evanston. That stretch has nine stations. In weekday rush periods
          its Express trains keep going from Howard to the Loop.
        </li>
        <li>
          <strong>The Yellow Line</strong> runs between Dempster-Skokie and Howard. It has three
          stations. The CTA says people still call it the Skokie Swift, its
          original name.
        </li>
      </ul>
      <p>
        A station that several lines share is counted once for each line here, which is why the eight add up to more than 146. The counts include State/Lake, which is closed.
      </p>
      <p>
        Howard is where the Red, Purple and Yellow Lines meet. Clark/Lake
        downtown has the most lines of any station, with six. The Blue Line is the longest of the eight at about 27.6 miles, and we measured them all for our ranking of{" "}
        <Link href="/longest-cta-bus-routes-train-lines">
          the longest CTA bus routes and train lines
        </Link>
        .
      </p>

      <h2 id="loop">How the Loop&nbsp;works</h2>
      <p>
        Downtown, five lines share one rectangle of elevated track above Lake,
        Wabash, Van Buren and Wells. That rectangle is the Loop. It opened on
        October 12, 1897, and downtown Chicago goes by the same name. One lap
        is about 2 miles.
      </p>
      <p>
        Orange, Pink and Purple Line Express trains go around it clockwise.
        Brown Line trains go the other way. Each one makes every stop on the
        way round and then heads back out along the route it came in on. The
        Green Line doesn&rsquo;t circle. It crosses along the Lake and Wabash
        sides and carries on.
      </p>
      <p>The Loop has eight stations, and one of them is closed.</p>
      <ul>
        <li>Clark/Lake</li>
        <li>State/Lake</li>
        <li>Washington/Wabash</li>
        <li>Adams/Wabash</li>
        <li>Harold Washington Library-State/Van Buren</li>
        <li>LaSalle/Van Buren</li>
        <li>Quincy</li>
        <li>Washington/Wells</li>
      </ul>
      <p>
        State/Lake is the closed one. It shut on January 5, 2026 for a rebuild the CTA says will run into 2029. Use Clark/Lake or Washington/Wabash instead.
      </p>
      <p>
        If you&rsquo;re on a Loop platform, read the sign on the front of the train before you get on. Orange Line trains to Midway, Pink Line trains to 54th/Cermak and Purple Line trains to Linden all go round the same way and stop at the same platform.
      </p>

      <h2 id="subway">Does Chicago have a&nbsp;subway?</h2>
      <p>
        Yes, a short one. Of everything the L runs on, 11.4 miles is subway.
        The Red Line goes under State Street downtown, in a tunnel that opened
        on October 17, 1943. The Blue Line goes under Dearborn Street, in one
        that opened on February 25, 1951.
      </p>
      <p>
        Those are the only two lines that go underground downtown, and the
        other five that reach downtown stay above the street on the Loop.
      </p>
      <p>
        So if someone asks for the subway or the metro in Chicago, they mean the L. The CTA&rsquo;s own welcome page calls them metro trains.
      </p>

      <h2 id="destinations">Which L line goes&nbsp;where</h2>
      <p>These are the stops for a few common trips.</p>
      <ul>
        <li>
          <strong>O&rsquo;Hare airport</strong> is the last stop on the Blue Line, 40 to 45
          minutes from downtown.
        </li>
        <li>
          <strong>Midway airport</strong> is the last stop on the Orange Line, 20 to 25 minutes
          from downtown.
        </li>
        <li>
          <strong>Wrigley Field</strong> is half a block west of the Red Line&rsquo;s Addison
          stop.
        </li>
        <li>
          <strong>The White Sox ballpark</strong> is a block west of the Red Line&rsquo;s
          Sox-35th stop. The Green Line&rsquo;s 35th-Bronzeville-IIT stop is
          three blocks away.
        </li>
        <li>
          <strong>The United Center</strong> is a short walk from Damen on the Green Line, from
          Ashland on the Green and Pink Lines, and from Illinois Medical
          District on the Blue Line.
        </li>
        <li>
          <strong>Soldier Field</strong> and the{" "}
          <strong>Museum Campus</strong> are east of Roosevelt, a stop on
          the Red, Orange and Green Lines. The walk takes about 15 minutes, or
          the 146 bus goes from Roosevelt to the museums.
        </li>
        <li>
          <strong>The Art Institute</strong> is a block east of Adams/Wabash on the Loop.
        </li>
        <li>
          <strong>Chinatown</strong> has its own Red Line stop, Cermak-Chinatown.</li>
        <li>
          <strong>McCormick Place</strong> has its own Green Line stop, Cermak-McCormick Place.
        </li>
        <li>
          <strong>Evanston</strong> is on the Purple Line.
        </li>
      </ul>
      <p>
        Our guide to{" "}
        <Link href="/cta-ohare-midway-airport">
          getting to O&rsquo;Hare and Midway on the CTA
        </Link>{" "}
        has the fares and where to find each airport station.
      </p>

      <h2 id="hours">When the L&nbsp;runs</h2>
      <p>
        The Red and Blue Lines run 24 hours a day, every day. The other six
        shut down overnight. Their last trains leave between 11 p.m. and a little
        after 2 a.m., and on weekdays the first ones leave between 3 and 5 a.m. On Sundays and holidays they start later.
      </p>
      <p>
        The Yellow Line finishes first, a little after 11 p.m. The Brown Line keeps going until a little after 2 a.m. most nights. The Purple Line only reaches
        downtown in the weekday morning and afternoon rush. The rest of the
        week you change to the Red Line at Howard.
      </p>
      <p>
        We list the first and last train on every line in{" "}
        <Link href="/which-cta-lines-run-24-hours">
          which CTA lines run 24 hours
        </Link>
        .
      </p>

      <h2 id="fares">L train fares and&nbsp;passes</h2>
      <p>
        One ride costs $2.50. Tap a Ventra card, a contactless bank card or
        your phone at the turnstile. The one exception is
        O&rsquo;Hare, where getting on costs $5. Riding out to O&rsquo;Hare is
        the regular $2.50.
      </p>
      <p>
        Tap the same card again within two hours and up to two more rides are
        free, on a train or a bus.
      </p>
      <p>
        If you don&rsquo;t have any of those, the vending machines in every
        station sell a single-trip ticket for $3, or $5 at O&rsquo;Hare. It
        covers up to three rides within two hours. A new Ventra card costs $5,
        and you get the $5 back as fare if you register the card within 90
        days.
      </p>
      <p>
        Passes give you unlimited rides on CTA trains and buses, and on Pace
        buses in the suburbs, starting from the first tap.
      </p>
      <DataTable columns={["Pass", "Price"]} rows={passPrices} />
      <p>
        A pass also covers the $5 fare at O&rsquo;Hare. Children under 7 ride
        free with a paying adult, and children 7 to 11 pay a reduced fare of
        $1.25.
      </p>

      <h2 id="riding">How to ride the&nbsp;L</h2>
      <ol>
        <li>
          <strong>Pay at the turnstile.</strong> Touch your card or phone to the reader on top
          and walk through.
        </li>
        <li>
          <strong>Follow the signs to your platform.</strong> They name the end of the line the
          train is heading for, so know yours before you go in. Red Line trains
          go to Howard or to 95th/Dan Ryan. Blue Line trains go to O&rsquo;Hare or to Forest Park, and at some hours they end at UIC-Halsted.
        </li>
        <li>
          <strong>Check the train when it pulls in.</strong> The front and the side show the
          line&rsquo;s color and where it&rsquo;s going.
        </li>
        <li>
          <strong>Let people off first</strong>, then move all the way into the car. Maps are
          posted in every car.
        </li>
      </ol>
      <p>
        The CTA says every station has an employee on duty, so you can ask. It counts 110 of its 146 stations as accessible. Elevators do go out
        of service, so check its elevator alerts on the day you ride.
      </p>
      <p>
        You can bring a bike on any train except in weekday rush periods, 7 to
        9 a.m. and 4 to 6 p.m. Two bikes are allowed in each car.
      </p>
      <p>
        For arrival times, open the Arrivals tab in{" "}
        <Link href="/">Transit Stats</Link>. It shows live times for CTA train
        stations and bus stops, and the app is free. The CTA&rsquo;s own Train
        Tracker also works on the web and by text message. We compared the
        other apps in <Link href="/best-cta-apps">the best CTA apps</Link>. If
        you ride the bus as well, we wrote{" "}
        <Link href="/chicago-cta-bus-guide">a guide to CTA buses</Link> too.
        Riding in Boston as well? Our guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        covers the MBTA.
      </p>

      <h2 id="most-ridden">The L lines Transit Stats riders log&nbsp;most</h2>
      <p>
        Transit Stats riders had logged 48,306 rides through October 2026. The
        Red Line had the most of any line, 10,407. The Brown Line was second
        with 6,237 and the Blue Line third with 3,828. The full list is in{" "}
        <Link href="/most-popular-cta-stops-lines">
          Chicago&rsquo;s most popular CTA stops and lines
        </Link>
        .
      </p>
      <p>
        By the CTA&rsquo;s count the busiest station is Clark/Lake, with 2.66
        million entries from January through August 2026. We ranked the top ten
        in{" "}
        <Link href="/busiest-cta-stations-bus-routes">
          the busiest CTA stations and bus routes
        </Link>
        .
      </p>
      <p>
        Transit Stats is free. It keeps a log of each ride you take and adds up your rides, distance and time, with a map of every stop you have used.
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
          (lines, stations, track miles, opening dates, 2025 ridership)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/riding-the-train/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, How to ride the train
          </a>{" "}
          (the name, paying, platforms and train signs)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/schedules/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Schedules and Route Info
          </a>{" "}
          (the eight line pages with each route, its stations and hours)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/station/jacr"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Jackson station on the Red Line
          </a>{" "}
          (a subway station on State Street)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/travel-information/rail-station/?StopId=75"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Jackson station on the Blue Line
          </a>{" "}
          (a subway station on Dearborn Street)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/fares/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Fares
          </a>{" "}
          (fares, transfers, tickets and passes)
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
            href="https://www.transitchicago.com/sports/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Sports
          </a>{" "}
          (stops for Wrigley Field, the White Sox, the United Center and
          Soldier Field)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/museums/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Museums
          </a>{" "}
          (the Art Institute and the Museum Campus)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/attractions/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Attractions
          </a>{" "}
          (Chinatown and McCormick Place)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/airports/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Getting to and from the airports
          </a>{" "}
          (ride times from the airports)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/bikeandride/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Bike and ride
          </a>{" "}
          (when bikes are allowed on trains)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/howto/trackerexplained/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Bus and Train trackers explained
          </a>{" "}
          (Train Tracker on the web, by text and in apps)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/accessibility/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Accessible transit
          </a>{" "}
          (accessible stations)
        </li>
        <li>
          <a
            href="https://www.transitchicago.com/simplified-start/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CTA, Hello and welcome
          </a>{" "}
          (the CTA&rsquo;s quick start page)
        </li>
      </ul>
    </>
  );
}
