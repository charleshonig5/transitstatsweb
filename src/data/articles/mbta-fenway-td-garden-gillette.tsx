import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";

// Stops, routes, walking directions, last trains, crowd advice, event
// trains and accessibility are from mbta.com's destination pages for
// Fenway Park, TD Garden and Gillette Stadium and its stop pages, read in
// December 2026, checked against the MBTA's V3 API (which routes serve each
// stop, and each Commuter Rail stop's zone). TD Garden directions are also
// from tdgarden.com, and Gillette event train rules from
// gillettestadium.com. Event train times and prices are set for each event.
const glance = [
  { value: "B, C or D", label: "Green Line trains to Kenmore, for Fenway Park" },
  { value: "North Station", label: "Orange and Green Line stop for TD Garden" },
  { value: "$20", label: "Round trip event train to Gillette, for most events" },
  { value: "1/4 mile", label: "From Foxboro station to Gillette Stadium" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        For Fenway Park, take any B, C or D Green Line train to Kenmore, or a
        D train to Fenway. For TD Garden, take the Orange or Green Line to
        North Station. For Gillette Stadium, take a special event train from
        South Station, about $20 round trip, with tickets sold only in the
        mTicket app. Each venue gets crowded before and after events, so load
        your fare for the round trip before you go.
      </p>

      <h2 id="at-a-glance">Boston venues on the T at a&nbsp;glance</h2>
      <StatGrid stats={glance} />
      <p>
        Check the MBTA&rsquo;s service alerts before any event. Track work
        sometimes closes part of a line and replaces trains with shuttle
        buses, often on weekends.
      </p>

      <h2 id="fenway">How to get to Fenway Park on the&nbsp;T</h2>
      <p>
        Fenway Park is a short walk from two Green Line stations. The B, C and
        D branches all stop at Kenmore. Only the D branch stops at Fenway
        station.
      </p>
      <ul>
        <li>
          <strong>From downtown</strong>, take any B, C or D train outbound
          from Park Street or Government Center to Kenmore.
        </li>
        <li>
          <strong>On an E train</strong> from Medford/Tufts or North Station,
          change to a B, C or D train at Park Street, Boylston, Arlington or
          Copley. Coming in on the E from Heath Street, change at Park Street.
          The E branch doesn&rsquo;t stop at Kenmore or Fenway.
        </li>
        <li>
          <strong>On Commuter Rail</strong>, the Framingham/Worcester Line
          stops at Lansdowne, next to the park. From South Station or Back
          Bay the fare is $2.40. From farther out you pay the fare for your
          own station&rsquo;s zone.
        </li>
        <li>
          <strong>By bus</strong>, routes including the 8, 19, 47, 55, 57 and
          60 stop nearby.
        </li>
      </ul>
      <p>
        After a game, lines for the fare machines get long, so load enough for
        the trip home before you go. From Sunday to Thursday the last Green
        Line trains toward downtown leave Kenmore at about 20 to 1 in the
        morning, and on Friday and Saturday nights about an hour later. If a
        game looks like running late, an alert goes up on the big screen
        before the last train. The Arrivals tab in <Link href="/">Transit Stats</Link> shows the next
        trains at Kenmore, so you can see whether to wait out the crowd.
      </p>
      <p>
        Kenmore and Lansdowne have elevators. Fenway station doesn&rsquo;t,
        but it has a raised platform for some cars and a portable lift.
      </p>

      <h2 id="td-garden">How to get to TD Garden on the&nbsp;T</h2>
      <p>
        TD Garden is built over North Station&rsquo;s Commuter Rail platforms.
        The Orange Line and the D and E branches of the Green Line stop at
        North Station too, under Causeway Street. From the subway, go upstairs
        and cross Causeway Street, or take the passageway under it.
      </p>
      <ul>
        <li>
          <strong>From the Red Line</strong>, change at Park Street to a D or
          E Green Line train and ride three stops to North Station.
        </li>
        <li>
          <strong>From the Blue Line</strong>, change at Government Center to
          a D or E train and ride two stops.
        </li>
        <li>
          <strong>From a B or C train</strong>, get off at Government Center,
          where those branches end, and take a D or E train.
        </li>
        <li>
          <strong>On Commuter Rail</strong>, the Fitchburg, Haverhill, Lowell
          and Newburyport/Rockport Lines end at North Station, right under the
          arena. From the south, lines that stop at Back Bay connect to the
          Orange Line there. From the Kingston, Greenbush, Fall River/New
          Bedford and Fairmount Lines, get off at South Station and take the
          Red Line to Park Street.
        </li>
      </ul>
      <p>
        From Sunday to Thursday the last Orange Line trains leave North
        Station at about a quarter to 1 in the morning, and on Friday and
        Saturday nights about an hour later. Last Green Line times depend on
        the direction, so check yours. North Station has elevators to every
        platform, including the passageway to the Commuter Rail and the
        arena.
      </p>

      <h2 id="gillette">How to get to Gillette Stadium on the&nbsp;T</h2>
      <p>
        Gillette Stadium is in Foxborough, south of Boston. For Patriots
        home games, many concerts and some New England Revolution
        matches, the MBTA runs special event trains to Foxboro station, about
        a quarter mile from the stadium near Lots 3 and 4.
      </p>
      <ul>
        <li>
          <strong>Where they leave from.</strong> Event trains leave South
          Station and stop at Back Bay and Dedham Corporate Center. For some
          events, trains also run from Providence, stopping at
          Pawtucket/Central Falls, Attleboro and Mansfield.
        </li>
        <li>
          <strong>Tickets.</strong> A round trip costs $20. Tickets are sold
          only in the mTicket app, until the
          train is full, with no refunds. Everyone needs one, children
          included, and regular Commuter Rail passes don&rsquo;t count.
        </li>
        <li>
          <strong>Timing.</strong> Trains usually get to Foxboro about an hour
          before the event starts and leave about 30 minutes after it ends.
        </li>
        <li>
          <strong>Rules.</strong> The stadium&rsquo;s bag rules apply on the
          train, and alcohol isn&rsquo;t allowed.
        </li>
      </ul>
      <p>
        On weekdays the Franklin/Foxboro Line also runs regular trains between
        South Station and Foxboro, $8.75 each way. There are none on weekends.
        If you ride a regular train to an event, you still need an event train
        ticket to get home on the event train.
      </p>
      <p>
        Every event train stops only at fully accessible stations. Our guide
        to{" "}
        <Link href="/mbta-commuter-rail-zones-fares">
          Commuter Rail zones and fares
        </Link>{" "}
        covers regular tickets, and our{" "}
        <Link href="/mbta-charliecard-guide">CharlieCard guide</Link> covers
        paying on the subway.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/destinations/fenway-park"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Fenway Park
          </a>{" "}
          (Green Line stops, Lansdowne, buses, crowds and the last train)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/td-garden"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, TD Garden
          </a>{" "}
          (North Station, directions, buses and the last trains)
        </li>
        <li>
          <a
            href="https://www.tdgarden.com/transportation"
            target="_blank"
            rel="noopener noreferrer"
          >
            TD Garden, Transportation
          </a>{" "}
          (changing from the Red and Blue Lines)
        </li>
        <li>
          <a
            href="https://www.mbta.com/destinations/gillette-stadium"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Gillette Stadium
          </a>{" "}
          (event trains, stops, tickets, timing, bag and alcohol rules, regular
          weekday trains and accessibility)
        </li>
        <li>
          <a
            href="https://www.gillettestadium.com/transportation/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Gillette Stadium, Transportation
          </a>{" "}
          (event trains all Patriots season)
        </li>
        <li>
          <a
            href="https://www.gillettestadium.com/events/2026-new-england-patriots-vs-minnesota-vikings/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Gillette Stadium, Patriots vs. Vikings event guide
          </a>{" "}
          (passes not valid on event trains, and needing an event ticket for
          the ride home)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2026-10-15/mbta-and-keolis-run-special-event-train-navy-vs-notre-dame-football-game-gillette"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, event train for Navy vs. Notre Dame, October 15, 2026
          </a>{" "}
          (children need a ticket too)
        </li>
        <li>
          <a
            href="https://www.mbta.com/stops/place-fenwy"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Fenway station
          </a>
          ,{" "}
          <a
            href="https://www.mbta.com/stops/place-kencl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kenmore
          </a>
          ,{" "}
          <a
            href="https://www.mbta.com/stops/place-WML-0025"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lansdowne
          </a>{" "}
          and{" "}
          <a
            href="https://www.mbta.com/stops/place-north"
            target="_blank"
            rel="noopener noreferrer"
          >
            North Station
          </a>{" "}
          (elevators and platforms)
        </li>
        <li>
          <a
            href="https://www.mbta.com/stops/place-FS-0049"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Foxboro station
          </a>{" "}
          (its location near Lots 3 and 4)
        </li>
        <li>
          <a
            href="https://www.mbta.com/alerts"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Service Alerts
          </a>{" "}
          (track work and shuttle buses)
        </li>
        <li>
          <a
            href="https://www.mbta.com/developers/v3-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, V3 API
          </a>{" "}
          (which lines stop at each station, Commuter Rail zones, and last
          trains on weeknights and weekends)
        </li>
      </ul>
    </>
  );
}
