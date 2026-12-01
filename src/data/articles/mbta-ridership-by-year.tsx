import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import HorizontalBarChart from "@/components/charts/HorizontalBarChart";
import DonutChart from "@/components/charts/DonutChart";

// MBTA open data portal, "MBTA Monthly Ridership By Mode and Line"
// (2048258a18354256a650d41f8fe4532c), July 2018 to October 2026, read in
// December 2026. Yearly figures add up each month's Total rows. Subway is
// Heavy Rail (Red, Orange, Blue) plus Light Rail (Green, Mattapan). Bus is
// All Bus, Silver Line included. The RIDE is left out. The dataset has no
// Commuter Rail or ferry rows for July 2025 or October 2026, so those modes
// are compared over January to September. The July 2024 bus weekday and
// Saturday rows are swapped in the dataset, but its Total row is
// consistent with June and August, and only Total rows are used for years.
const glance = [
  { value: "237.8M", label: "Subway and bus rides in 2025, the most since 2019" },
  { value: "72%", label: "2025 subway and bus rides as a share of 2019" },
  { value: "+7.3%", label: "Subway and bus rides, January to October 2026, vs 2025" },
  { value: "103%", label: "Commuter Rail rides in 2026 as a share of 2019, January to September" },
];

const byYear = [
  { name: "2025", value: 237784867 },
  { name: "2024", value: 215967682 },
  { name: "2023", value: 208148703 },
  { name: "2022", value: 197751187 },
  { name: "2021", value: 153398553 },
  { name: "2020", value: 135563507 },
  { name: "2019", value: 328862137 },
];

const shareOf2019 = [
  { name: "2025", value: 72 },
  { name: "2024", value: 66 },
  { name: "2023", value: 63 },
  { name: "2022", value: 60 },
  { name: "2021", value: 47 },
  { name: "2020", value: 41 },
];

// January to October 2026 as a share of January to October 2019, except
// Commuter Rail and ferry, January to September.
const byLine2026 = [
  { name: "Commuter Rail", value: 103 },
  { name: "Ferry", value: 101 },
  { name: "Silver Line", value: 92 },
  { name: "All buses, Silver Line included", value: 85 },
  { name: "Blue Line", value: 79 },
  { name: "Green Line and Mattapan Trolley", value: 77 },
  { name: "Orange Line", value: 75 },
  { name: "Red Line", value: 66 },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        The MBTA carried 237.8 million subway and bus rides in 2025, its most
        since 2019 and about 72% of that year&rsquo;s total. Riding is still
        growing. From January to October 2026 subway and bus rides were up
        7.3% on the same months of 2025, and Commuter Rail carried more rides
        from January to September than in the same months of 2019.
      </p>
      <p>
        We built <Link href="/">Transit Stats</Link> to show riders their own
        trips, and we keep an eye on the MBTA&rsquo;s numbers too.
      </p>

      <h2 id="at-a-glance">MBTA ridership at a&nbsp;glance</h2>
      <StatGrid stats={glance} />

      <h2 id="by-year">MBTA subway and bus ridership by&nbsp;year</h2>
      <p>
        Subway and bus rides make up most MBTA riding. These are the totals
        for each year from 2019, the last year before the pandemic.
      </p>
      <HorizontalBarChart data={byYear} />
      <ul>
        <li>
          <strong>2025</strong>, 237.8 million (subway 144.1 million, bus 93.7
          million)
        </li>
        <li>
          <strong>2024</strong>, 216.0 million (subway 122.3 million, bus 93.7
          million)
        </li>
        <li>
          <strong>2023</strong>, 208.1 million (subway 120.0 million, bus 88.2
          million)
        </li>
        <li>
          <strong>2022</strong>, 197.8 million (subway 116.8 million, bus 80.9
          million)
        </li>
        <li>
          <strong>2021</strong>, 153.4 million (subway 87.9 million, bus 65.5
          million)
        </li>
        <li>
          <strong>2020</strong>, 135.6 million (subway 75.4 million, bus 60.2
          million)
        </li>
        <li>
          <strong>2019</strong>, 328.9 million (subway 212.5 million, bus 116.4
          million)
        </li>
      </ul>
      <p>
        In 2020 subway and bus riding fell by 59%. It has grown every year
        since. In 2025 it added 21.8 million rides over 2024, all of them on
        the subway, while bus rides were flat.
      </p>

      <h2 id="recovery">How close the MBTA is to 2019</h2>
      <p>Subway and bus rides each year as a share of 2019 (percent).</p>
      <HorizontalBarChart data={shareOf2019} valueSuffix="%" />
      <p>
        Buses have come back further than the subway. In 2025 bus riding was
        at 80% of 2019 and subway riding at 68%.
      </p>
      <DonutChart trainRides={144115295} busRides={93669572} />
      <ul>
        <li>Subway rides in 2025, 144.1 million (61%)</li>
        <li>Bus rides in 2025, 93.7 million (39%)</li>
      </ul>

      <h2 id="2026">MBTA ridership in&nbsp;2026</h2>
      <p>
        From January to October 2026 the subway and buses carried 214.3
        million rides, up 7.3% from 199.8 million in the same months of 2025.
        That&rsquo;s 77% of the same months of 2019. The subway is up 8.2% on
        2025 and buses 5.9%.
      </p>
      <p>
        October 2026 had 938,000 subway and bus rides on an average weekday,
        the most for any month since February 2020. The MBTA&rsquo;s own figure
        for all its weekday ridership{" "}
        <a
          href="https://www.mbta.com/news/2026-11-19/the-first-time-the-pandemic-average-mbta-weekday-ridership-topped-one-million"
          target="_blank"
          rel="noopener noreferrer"
        >
          topped one million rides in October 2026
        </a>
        , the first time since February 2020.
      </p>

      <h2 id="why">Why MBTA ridership is&nbsp;growing</h2>
      <p>
        The MBTA puts the growth down to faster, more frequent and cheaper
        service.
      </p>
      <ul>
        <li>
          <strong>Faster trains.</strong> The 2024 Track Improvement Program
          removed more than 220 speed restrictions on the subway.
        </li>
        <li>
          <strong>More service.</strong> Buses now run more service than
          before the pandemic, on simpler and more frequent routes.
        </li>
        <li>
          <strong>Lower fares.</strong> In a six month pilot that started on
          September 1, 2026, express buses cost the same as local buses, and
          riders who pay the same way the whole trip can change between the
          subway, buses and ferries as often as they like within two hours and
          pay only the highest fare. Most
          Commuter Rail monthly passes were half price from June to November
          2026, and Commuter Rail was free on Fridays from June to August.
        </li>
      </ul>

      <h2 id="by-line">Ridership by line and&nbsp;mode</h2>
      <p>
        Rides in 2026 as a share of the same months of 2019 (percent).
        Commuter Rail and the ferry are January to September, the rest
        January to October.
      </p>
      <HorizontalBarChart data={byLine2026} valueSuffix="%" />
      <p>
        Commuter Rail and the ferry carried as many rides in the first nine
        months of 2026 as in the same months of 2019. For Commuter Rail much
        of that came during the fare discounts. From January to May it was at
        99.5% of 2019, and from June to September at 107%. The Red Line is furthest behind, at about two thirds of its
        2019 riding. Our list of the{" "}
        <Link href="/busiest-mbta-stations-bus-routes">
          busiest MBTA stations and bus routes
        </Link>{" "}
        shows where those riders get on.
      </p>

      <h2 id="commuter-rail">Commuter Rail and ferry ridership by&nbsp;year</h2>
      <ul>
        <li>
          <strong>Commuter Rail</strong> carried 32.0 million rides in 2019,
          8.5 million in 2020 and 30.3 million in 2024, 95% of 2019.
        </li>
        <li>
          <strong>The ferry</strong> carried 1.6 million rides in 2019 and 1.4
          million in 2024.
        </li>
      </ul>
      <p>
        The MBTA&rsquo;s data has no Commuter Rail or ferry figures for July
        2025, so there&rsquo;s no full total for 2025. Our guide to{" "}
        <Link href="/mbta-commuter-rail-zones-fares">
          Commuter Rail zones and fares
        </Link>{" "}
        covers riding it.
      </p>

      <h2 id="how-counted">How MBTA ridership is&nbsp;counted</h2>
      <p>
        The MBTA counts a ride every time someone boards a train or bus. A
        trip from a bus to the Green Line to the Red Line is three rides. On
        the subway and buses it uses automatic passenger counters where it
        can and estimates from fare data where it can&rsquo;t. Commuter Rail
        rides come from conductor counts and counts at the terminal stations.
      </p>
      <p>
        The figures here leave out The RIDE, the MBTA&rsquo;s door to door
        service for riders with disabilities. Ferries didn&rsquo;t run at all
        in April and May 2020.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://mbta-massdot.opendata.arcgis.com/datasets/2048258a18354256a650d41f8fe4532c"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA Open Data Portal, Monthly Ridership By Mode and Line
          </a>{" "}
          (every ride total and share, July 2018 to October 2026)
        </li>
        <li>
          <a
            href="https://www.mbta.com/performance-metrics/ridership-the-t"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Ridership on the T
          </a>{" "}
          (how rides are counted)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2026-11-19/the-first-time-the-pandemic-average-mbta-weekday-ridership-topped-one-million"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, average weekday ridership tops one million, November 19,
            2026
          </a>{" "}
          (the October 2026 milestone and the reasons for the growth)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2026-03-23/spring-2026-service-update-mbta-restores-bus-service-beyond-pre-covid-levels-and"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, spring 2026 service update, March 23, 2026
          </a>{" "}
          (bus service above its pre-pandemic level)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2026-07-28/governor-healey-announces-new-mbta-affordability-initiatives-extends-commuter-rail"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, new affordability initiatives, July 28, 2026
          </a>{" "}
          (the transfer and express bus fare pilots and the fall Commuter Rail
          discounts)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2026-03-30/governor-healey-announces-summer-savings-commuter-rail-riders"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, summer savings for Commuter Rail riders, March 30, 2026
          </a>{" "}
          (half price monthly passes and free Fridays, June to August)
        </li>
        <li>
          <a
            href="https://www.boston.com/news/local-news/2020/03/16/mbta-reduced-schedules-coronavirus/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Boston.com, MBTA reduced schedules, March 16, 2020
          </a>{" "}
          (ferries suspended in spring 2020)
        </li>
      </ul>
    </>
  );
}
