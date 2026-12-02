export interface Faq {
  question: string;
  answer: string; // Plain text: rendered on the page AND in FAQPage JSON-LD, so they always match
}

export interface Section {
  id: string;    // The id on the article's <h2>, so the rail link lands on it
  label: string; // Rail name: the heading cut to two words at most
}

/* The Resources page's filter pills. "guides" are how-tos, "cta-data" is
   built on the CTA's published numbers, "app-data" on rides tracked in
   Transit Stats. */
export type PostCategory = "guides" | "cta-data" | "app-data";

/* The city an article is about. The Resources page's tabs are the cities,
   and "More resources" under an article suggests the same city's. */
export type PostCity = "chicago" | "boston";

export interface Post {
  slug: string;
  city: PostCity;
  category: PostCategory;
  title: string;
  subtitle: string;
  description: string;
  imageAlt: string;
  date: string;           // ISO 8601 first-published date (structured data)
  displayDate: string;     // Human-readable
  updated: string;         // ISO 8601 last substantive update (dateModified, og:modified_time, sitemap lastmod)
  displayUpdated: string;  // Human-readable
  author: string;
  sections: Section[];     // One per <h2> in the article file, same order
  faqs: Faq[];
}

export const posts: Post[] = [
  {
    slug: "mbta-charliecard-guide",
    city: "boston",
    category: "guides",
    title: "How to get and use a CharlieCard in Boston",
    subtitle:
      "A CharlieCard is the MBTA's reusable fare card. Where to get one free, how to load it, fares and passes, transfers, reduced fares and lost cards.",
    description:
      "A CharlieCard is the MBTA's reusable fare card. Where to get one free, how to load it, fares and passes, transfers, reduced fares and lost cards.",
    imageAlt:
      "The ornate iron entrance to Copley station on the Green Line, beside the Boston Public Library",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "ways-to-pay", label: "Ways to pay" },
      { id: "where-to-get", label: "Where to get one" },
      { id: "add-money", label: "Adding money" },
      { id: "passes", label: "Passes" },
      { id: "transfers", label: "Transfers" },
      { id: "reduced-fares", label: "Reduced fares" },
      { id: "lost-card", label: "Lost cards" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "Where can I get a CharlieCard?",
        answer:
          "From the original fare machines in most subway stations, from MBTA staff at most subway stations, or free at any Boston Public Library and the Charlie Service Center at 296 Washington Street near Downtown Crossing.",
      },
      {
        question: "Is a CharlieCard free?",
        answer:
          "Yes. CharlieCards come at no extra cost from most original subway fare machines, and blank cards are free at the Charlie Service Center, Boston Public Library branches and some partner organizations. You pay only for the money or pass you load on it.",
      },
      {
        question: "How do I add money to a CharlieCard?",
        answer:
          "At an original fare machine with a card, cash or EBT, at the Charlie Service Center or a retail store, or with up to $20 in cash at a bus fare box. You can't add money online.",
      },
      {
        question: "Do I need a CharlieCard to ride the T?",
        answer:
          "No. You can tap a contactless credit or debit card, phone or watch on the subway and buses for the same fare. A CharlieCard is better if you want a pass or a reduced fare.",
      },
      {
        question: "Does a CharlieCard work on Commuter Rail or the ferry?",
        answer:
          "Not on the ferry. On Commuter Rail it works only within Zone 1A on the Fairmount Line, or on a card printed with a monthly Commuter Rail pass.",
      },
    ],
  },
  {
    slug: "mbta-fenway-td-garden-gillette",
    city: "boston",
    category: "guides",
    title: "Fenway, TD Garden and Gillette on the T",
    subtitle:
      "How to get to Fenway Park, TD Garden and Gillette Stadium on the T. The right Green Line trains, North Station, and the $20 Gillette event trains.",
    description:
      "How to get to Fenway Park, TD Garden and Gillette Stadium on the T. The right Green Line trains, North Station, and the $20 Gillette event trains.",
    imageAlt:
      "A full crowd at Fenway Park under the lights at dusk, with storm clouds over the ballpark",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "fenway", label: "Fenway Park" },
      { id: "td-garden", label: "TD Garden" },
      { id: "gillette", label: "Gillette Stadium" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What T stop is Fenway Park?",
        answer:
          "Kenmore, on the B, C and D branches of the Green Line, or Fenway station on the D branch. Both are a short walk from the park. The Lansdowne Commuter Rail stop is next to it too.",
      },
      {
        question: "Does the E train go to Fenway Park?",
        answer:
          "No. The E branch doesn't stop at Kenmore or Fenway. Change to a B, C or D train at Park Street. Coming from Medford/Tufts or North Station, Boylston, Arlington and Copley work too.",
      },
      {
        question: "What T stop is TD Garden?",
        answer:
          "North Station, on the Orange Line and the D and E branches of the Green Line. The Fitchburg, Haverhill, Lowell and Newburyport/Rockport Commuter Rail Lines end at North Station, under the arena.",
      },
      {
        question: "How do I get to Gillette Stadium on the T?",
        answer:
          "Take an MBTA event train from South Station, or from Providence for some events. A round trip costs $20 for most events and tickets are sold only in the mTicket app.",
      },
      {
        question: "What time is the last train after a Red Sox game?",
        answer:
          "From Sunday to Thursday the last Green Line trains toward downtown leave Kenmore at about 20 to 1 in the morning, and on Friday and Saturday nights about an hour later. If a game looks like running late, an alert goes up on the big screen before the last train.",
      },
    ],
  },
  {
    slug: "mbta-ridership-by-year",
    city: "boston",
    category: "cta-data",
    title: "MBTA ridership by year, 2019 to 2026",
    subtitle:
      "The MBTA carried 237.8 million subway and bus rides in 2025, 72% of 2019. See MBTA ridership by year since 2019, by line and mode, and 2026 so far.",
    description:
      "The MBTA carried 237.8 million subway and bus rides in 2025, 72% of 2019. See MBTA ridership by year since 2019, by line and mode, and 2026 so far.",
    imageAlt:
      "Riders walking along a Commuter Rail platform at South Station in Boston, between two trains",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "by-year", label: "By year" },
      { id: "recovery", label: "Recovery" },
      { id: "2026", label: "2026" },
      { id: "why", label: "Why it's growing" },
      { id: "by-line", label: "By line" },
      { id: "commuter-rail", label: "Commuter Rail and ferry" },
      { id: "how-counted", label: "How it's counted" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is MBTA ridership?",
        answer:
          "In 2025 the MBTA carried 237.8 million subway and bus rides, about 72% of 2019. Commuter Rail carried 30.3 million rides in 2024, its last full year in the MBTA's data.",
      },
      {
        question: "Is MBTA ridership back to pre-pandemic levels?",
        answer:
          "Not on the subway and buses. From January to October 2026 they carried 77% of the rides of the same months of 2019. Commuter Rail and the ferry carried as many rides from January to September 2026 as in the same months of 2019, with summer their strongest stretch.",
      },
      {
        question: "Which MBTA line has recovered the least?",
        answer:
          "The Red Line. From January to October 2026 it carried about 66% of its rides in the same months of 2019. Buses are at about 85% and the Silver Line at 92%.",
      },
      {
        question: "How many rides does the MBTA carry each day?",
        answer:
          "In October 2026 the subway and buses averaged 938,000 rides on a weekday. The MBTA's figure for all its weekday ridership topped one million for the first time since February 2020.",
      },
      {
        question: "How does the MBTA count ridership?",
        answer:
          "It counts every boarding, so a trip with a transfer counts as more than one ride. Bus and subway counts come from automatic passenger counters and fare data, and Commuter Rail counts from conductors.",
      },
    ],
  },
  {
    slug: "busiest-mbta-stations-bus-routes",
    city: "boston",
    category: "cta-data",
    title: "Busiest MBTA subway stations and bus routes",
    subtitle:
      "Downtown Crossing is the busiest MBTA subway station and the 66 the busiest bus route. See the top 10 subway stations and bus routes by weekday riders.",
    description:
      "Downtown Crossing is the busiest MBTA subway station and the 66 the busiest bus route. See the top 10 subway stations and bus routes by weekday riders.",
    imageAlt: "Riders heading down into Harvard station in Cambridge under its red Buses and Trains sign",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "busiest-stations", label: "Busiest stations" },
      { id: "weekends", label: "Weekends" },
      { id: "lines", label: "Lines" },
      { id: "quietest", label: "Quietest stations" },
      { id: "busiest-routes", label: "Busiest bus routes" },
      { id: "bus-stations", label: "Bus stations" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the busiest MBTA subway station?",
        answer:
          "Downtown Crossing, with about 40,300 boardings on an average weekday in fall 2025, just ahead of Park Street. On weekends Park Street is the busiest.",
      },
      {
        question: "What is the busiest MBTA bus route?",
        answer:
          "The 66 between Harvard and Nubian, with about 13,400 boardings on an average weekday in fall 2025. The 116, 23, 28 and 1 come next.",
      },
      {
        question: "Which MBTA subway line has the most riders?",
        answer:
          "The Red Line, with about 169,000 boardings on an average weekday in fall 2025. The Orange Line is second, then the Green Line and the Blue Line.",
      },
      {
        question: "What is the least used MBTA subway station?",
        answer:
          "On the Red, Orange, Blue and Green Lines, Green Line surface stops are the quietest. Woodland and Waban on the D branch and Heath Street on the E branch each had under 200 boardings on an average weekday in fall 2025.",
      },
      {
        question: "How many people ride the MBTA subway each day?",
        answer:
          "The Red, Orange, Blue and Green Lines had about 474,000 boardings on an average weekday in fall 2025. A rider who changes lines counts once for each train.",
      },
    ],
  },
  {
    slug: "mbta-ferry-guide",
    city: "boston",
    category: "guides",
    title: "MBTA ferry routes, fares and docks",
    subtitle:
      "The MBTA runs eight ferry routes across Boston Harbor. See every route and dock, which run all year, the $2.40 to $9.75 fares, passes and how to pay.",
    description:
      "The MBTA runs eight ferry routes across Boston Harbor. See every route and dock, which run all year, the $2.40 to $9.75 fares, passes and how to pay.",
    imageAlt:
      "Boston's downtown waterfront across the harbor at dusk, seen from Fan Pier in the Seaport",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "routes", label: "Routes" },
      { id: "docks", label: "Docks" },
      { id: "fares", label: "Fares" },
      { id: "paying", label: "Paying" },
      { id: "riding", label: "Riding" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How much is the ferry in Boston?",
        answer:
          "An MBTA ferry trip inside the inner harbor costs $2.40, the same as the subway. Trips to Winthrop or Quincy cost $6.50, to Lynn $7.00 and to Hingham or Hull $9.75.",
      },
      {
        question: "What ferries does the MBTA run?",
        answer:
          "Eight routes. The Hingham, Hingham and Hull, Charlestown and Harbor Loop ferries run all year. The East Boston, Lynn, Winthrop and Quincy ferries run from spring to fall.",
      },
      {
        question: "Where do MBTA ferries leave from in Boston?",
        answer:
          "From five docks near downtown. Long Wharf (South) for Charlestown, Long Wharf (North) for Logan, Hingham, Hull, Lynn and East Boston, Lovejoy Wharf by North Station for the Harbor Loop, Central Wharf by the Aquarium for Winthrop and Quincy, and Rowes Wharf for the direct Hingham boats.",
      },
      {
        question: "Can I use a CharlieCard on the ferry?",
        answer:
          "No. Pay with a contactless card or phone, the mTicket app, a paper ticket or cash, except that the East Boston and direct Hingham boats don't take cash. Zone 1A CharlieTicket passes cover any trip inside the inner harbor.",
      },
      {
        question: "Do Boston ferries run in winter?",
        answer:
          "Four routes run all year, the Hingham, Hingham and Hull, Charlestown and Harbor Loop ferries. In early December 2026 all eight have weekday trips, but on Saturdays only the East Boston and Charlestown boats run.",
      },
    ],
  },
  {
    slug: "mbta-commuter-rail-zones-fares",
    city: "boston",
    category: "guides",
    title: "MBTA Commuter Rail zones and fares",
    subtitle:
      "MBTA Commuter Rail fares run from $2.40 in Zone 1A to $13.25 to Zone 10. How the 11 zones work, interzone fares, monthly passes and the $10 weekend pass.",
    description:
      "MBTA Commuter Rail fares run from $2.40 in Zone 1A to $13.25 to Zone 10. How the 11 zones work, interzone fares, monthly passes and the $10 weekend pass.",
    imageAlt:
      "An MBTA Commuter Rail train passing under the Zakim Bridge near North Station at sunset",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "zones", label: "Zones" },
      { id: "fares", label: "Fares" },
      { id: "passes", label: "Passes" },
      { id: "stations", label: "Stations" },
      { id: "buying", label: "Buying tickets" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How much is the MBTA Commuter Rail?",
        answer:
          "A one way ride costs $2.40 inside Zone 1A and up to $13.25 to Zone 10, depending on how far out your station is. Monthly passes cost $90 to $426, and a $10 pass covers unlimited rides on every line all weekend.",
      },
      {
        question: "How do MBTA Commuter Rail zones work?",
        answer:
          "There are 11 zones, from Zone 1A in Boston out to Zone 10. If a trip starts or ends in Zone 1A you pay the fare for the other station's zone. If neither station is in Zone 1A you pay an interzone fare based on how many zones you pass through.",
      },
      {
        question: "What is the MBTA Commuter Rail weekend pass?",
        answer:
          "A $10 pass that covers unlimited Commuter Rail rides on every line and zone on a Saturday and Sunday. On most holiday weekends a $10 Holiday Weekend Pass covers the whole long weekend. Neither covers event trains or the CapeFLYER.",
      },
      {
        question: "Can I use a CharlieCard on the Commuter Rail?",
        answer:
          "Mostly not. You can tap a CharlieCard for rides within Zone 1A on the Fairmount Line, and a card printed with a monthly Commuter Rail pass works up to its zone. Otherwise buy a ticket in the mTicket app, at a fare machine, at a ticket window or from the conductor.",
      },
      {
        question: "What zone is South Station in?",
        answer:
          "Zone 1A, along with North Station, Back Bay and 17 other stations in Boston and nearby cities. A Commuter Rail ride between two Zone 1A stations costs $2.40.",
      },
    ],
  },
  {
    slug: "longest-mbta-routes-lines",
    city: "boston",
    category: "guides",
    title: "The longest MBTA bus routes and train lines",
    subtitle:
      "The longest MBTA bus route is the 354 at about 19 miles. See every T subway line and Commuter Rail line ranked by length, and the shortest routes too.",
    description:
      "The longest MBTA bus route is the 354 at about 19 miles. See every T subway line and Commuter Rail line ranked by length, and the shortest routes too.",
    imageAlt:
      "Green Line trains at the Boston College stop at the end of the B branch, in early evening light",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "At a glance" },
      { id: "bus-routes", label: "Bus routes" },
      { id: "subway-lines", label: "Subway lines" },
      { id: "red-line", label: "Red Line" },
      { id: "commuter-rail", label: "Commuter Rail" },
      { id: "shortest", label: "Shortest" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the longest MBTA bus route?",
        answer:
          "The 354 express, about 19 miles from State Street in downtown Boston to North Burlington, through Woburn. A trip takes from about 45 minutes to a little over an hour.",
      },
      {
        question: "What is the longest T subway line?",
        answer:
          "The Red Line. A trip from Alewife to Braintree is about 17.7 miles and takes about 46 minutes in the middle of a weekday. The Green Line D branch, about 14.4 miles from Union Square to Riverside, is next.",
      },
      {
        question: "How long is the Red Line in Boston?",
        answer:
          "About 17.7 miles from Alewife to Braintree and about 11.9 miles from Alewife to Ashmont. It has 22 stations.",
      },
      {
        question: "What is the longest MBTA Commuter Rail line?",
        answer:
          "The Providence/Stoughton Line. Eight trains a weekday run about 62.9 miles from South Station to Wickford Junction in Rhode Island, which takes about 1 hour 45 minutes.",
      },
      {
        question: "What is the shortest MBTA route?",
        answer:
          "The East Boston ferry, about half a mile across the harbor between Long Wharf and Lewis Mall. The shortest bus route is the SLW Silver Line shuttle, about 1.2 miles, and on the subway the Mattapan Trolley is shortest, about 2.5 miles.",
      },
    ],
  },
  {
    slug: "does-mbta-run-24-hours",
    city: "boston",
    category: "guides",
    title: "Does the MBTA run 24 hours?",
    subtitle:
      "No, the MBTA doesn't run 24 hours. See the last T trains on every line on weeknights and weekends, the first trains, the latest buses and holiday hours.",
    description:
      "No, the MBTA doesn't run 24 hours. See the last T trains on every line on weeknights and weekends, the first trains, the latest buses and holiday hours.",
    imageAlt:
      "An Orange Line train waiting at Oak Grove station at night under a row of platform lights",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "all-night", label: "All night?" },
      { id: "last-trains", label: "Last trains" },
      { id: "first-trains", label: "First trains" },
      { id: "late-buses", label: "Late buses" },
      { id: "airport", label: "Logan" },
      { id: "holidays", label: "Holidays" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "Does the MBTA run 24 hours?",
        answer:
          "No. No MBTA subway line or bus route runs all night. The last trains leave the ends of the lines between about midnight and 1 a.m. from Sunday to Thursday, the Mattapan Trolley a little later, and about an hour later on Friday and Saturday nights.",
      },
      {
        question: "What time does the last T train leave?",
        answer:
          "From Sunday to Thursday the last trains leave the ends of the lines between about midnight and 1 a.m., depending on the line and direction. On Friday and Saturday nights they leave between about 1 and 2 a.m. The Mattapan Trolley runs latest, until half past 1 on weeknights and half past 2 on Friday and Saturday nights.",
      },
      {
        question: "What time does the T start in the morning?",
        answer:
          "Around 5 a.m. on weekdays and Saturdays. On weekdays the Green Line D from Riverside starts first, at about a quarter to 5. On Sundays the Red, Orange and Blue Lines start around 6 a.m., and the Green Line between about 5 and a little after 6.",
      },
      {
        question: "Does the T run later on weekends?",
        answer:
          "Yes. On Friday and Saturday nights the subway runs about an hour later than on other nights, with the last Green and Blue Line trains leaving the ends of the lines at nearly 2 a.m.",
      },
      {
        question: "Are there any overnight MBTA buses?",
        answer:
          "No route runs all night, but the 28 comes close. From Monday to Thursday its last trip leaves a little after 2 a.m. and its first at 3 a.m., under half an hour after the last one finishes. The 23, 57 and 111 also run past 2 a.m., and more routes do on Friday and Saturday nights.",
      },
    ],
  },
  {
    slug: "mbta-logan-airport",
    city: "boston",
    category: "guides",
    title: "How to get to Logan Airport on the T",
    subtitle:
      "How to get to and from Logan Airport on the T. The free SL1 from every terminal, the Blue Line and shuttle, ride times, the $2.40 fare and the ferry.",
    description:
      "How to get to and from Logan Airport on the T. The free SL1 from every terminal, the Blue Line and shuttle, ride times, the $2.40 fare and the ferry.",
    imageAlt:
      "A jet coming in to land at Logan Airport, with a cruise ship on Boston Harbor and another plane on the runway",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "overview", label: "At a glance" },
      { id: "sl1", label: "SL1 bus" },
      { id: "blue-line", label: "Blue Line" },
      { id: "to-logan", label: "To Logan" },
      { id: "ferry", label: "Ferry" },
      { id: "paying", label: "Paying" },
      { id: "other-routes", label: "Other routes" },
      { id: "before-going", label: "Before you go" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How do I get from Logan Airport to downtown Boston on the T?",
        answer:
          "Take the SL1 Silver Line bus from any terminal to South Station, about 25 minutes from Terminal A. Or take the free Massport shuttle to Airport station and the Blue Line, which reaches State in 5 minutes and Government Center in 7. The SL1 and the shuttle are free from the airport.",
      },
      {
        question: "Is the Silver Line free from Logan Airport?",
        answer:
          "Yes, the SL1 is. It is free when you get on at any Logan terminal. Going to the airport it charges the $2.40 subway fare, and the SL1 ride is free if you transfer to it from the Red Line.",
      },
      {
        question: "Does the Blue Line go to Logan Airport?",
        answer:
          "The Blue Line stops at Airport station, which isn't inside the terminals. A free Massport shuttle runs between Airport station and every terminal.",
      },
      {
        question: "How much does the T cost to Logan Airport?",
        answer:
          "$2.40 on the SL1 or the Blue Line. Rides from the airport on the SL1 and the Massport shuttle are free. A ferry between Logan and Long Wharf costs $2.40.",
      },
      {
        question: "Is there a ferry from Logan Airport?",
        answer:
          "Yes. Ferries leave the Logan Airport Ferry Terminal for Long Wharf, Lovejoy Wharf, the Aquarium, the Seaport, Winthrop, Quincy, Hingham and Hull. A trip inside the inner harbor costs $2.40. On the early December 2026 schedule the boats run only on weekdays, with more in the summer.",
      },
    ],
  },
  {
    slug: "mbta-bus-guide",
    city: "boston",
    category: "guides",
    title: "MBTA bus routes, fares and how to ride",
    subtitle:
      "The MBTA runs 150 bus routes around Boston. How to ride and pay the $1.70 fare, the Silver Line, the free 23, 28 and 29, late buses and the longest routes.",
    description:
      "The MBTA runs 150 bus routes around Boston. How to ride and pay the $1.70 fare, the Silver Line, the free 23, 28 and 29, late buses and the longest routes.",
    imageAlt:
      "An MBTA bus on the 504 Watertown Express route driving through heavy snow on a downtown Boston street",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "system", label: "System" },
      { id: "types", label: "Bus types" },
      { id: "silver-line", label: "Silver Line" },
      { id: "riding", label: "Riding" },
      { id: "fares", label: "Fares" },
      { id: "hours", label: "Hours" },
      { id: "bikes", label: "Bikes" },
      { id: "longest", label: "Longest routes" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How much is the bus in Boston?",
        answer:
          "One MBTA bus ride costs $1.70 with a CharlieCard, a CharlieTicket, a contactless card or phone, or cash. The SL1, SL2 and SL3 Silver Line routes charge the $2.40 subway fare. Children 11 and under ride free, and Routes 23, 28 and 29 are free for everyone through December 31, 2026.",
      },
      {
        question: "Are any MBTA buses free?",
        answer:
          "Yes. Routes 23, 28 and 29 are free for all riders through December 31, 2026, and you can get on at any door. The free fares end after that unless the City of Boston extends them. The SL1 is also free when you board at Logan Airport.",
      },
      {
        question: "Is the Silver Line a bus or a train?",
        answer:
          "The Silver Line is a bus. It shows up on the subway map, and parts of it run in their own lanes or tunnels, with fare gates at some underground stops. The SL1, SL2 and SL3 charge the subway fare and the SL4 and SL5 the bus fare.",
      },
      {
        question: "Do MBTA buses run all night?",
        answer:
          "No. Many routes run from about 5 a.m. to around 1 a.m. The 28 comes closest to all night. From Monday to Thursday its last trip leaves a little after 2 a.m. and its first at 3 a.m.",
      },
      {
        question: "How many bus routes does the MBTA have?",
        answer:
          "150, counting the six Silver Line routes, with 6,876 stops. Riders took 303,108 bus rides on an average weekday in 2025.",
      },
    ],
  },
  {
    slug: "boston-t-subway-lines",
    city: "boston",
    category: "guides",
    title: "Boston T subway lines and where they go",
    subtitle:
      "The Boston T has four subway lines, the Red, Orange, Blue and Green, plus the Mattapan Trolley. See where each goes, hours, the $2.40 fare and how to ride.",
    description:
      "The Boston T has four subway lines, the Red, Orange, Blue and Green, plus the Mattapan Trolley. See where each goes, hours, the $2.40 fare and how to ride.",
    imageAlt:
      "An Orange Line train toward Oak Grove pulling into Tufts Medical Center station in Boston, under the platform's arrival sign",
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    updated: "2026-12-01",
    displayUpdated: "December 1, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "the-t", label: "The T" },
      { id: "lines", label: "Four lines" },
      { id: "inbound", label: "Inbound" },
      { id: "green-line", label: "Green Line" },
      { id: "destinations", label: "Destinations" },
      { id: "hours", label: "Hours" },
      { id: "fares", label: "Fares" },
      { id: "riding", label: "Riding" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the T in Boston?",
        answer:
          "The T is Boston's name for the MBTA, the Massachusetts Bay Transportation Authority, and for its subway most of all. The subway has four lines named for colors, the Red, Orange, Blue and Green Lines, plus the Mattapan Trolley, with 124 stations and stops.",
      },
      {
        question: "What are the Boston subway lines?",
        answer:
          "There are four. The Red Line runs from Alewife to Ashmont and Braintree, the Orange Line from Oak Grove to Forest Hills and the Blue Line from Wonderland to Bowdoin. The Green Line has four branches, the B, C, D and E. The Mattapan Trolley carries on from the Red Line at Ashmont to Mattapan.",
      },
      {
        question: "Does the T run 24 hours?",
        answer:
          "No. The first trains leave around 5 a.m. on weekdays and Saturdays and around 6 a.m. on Sundays. The last ones leave the ends of the lines between about midnight and 1 a.m. from Sunday to Thursday, the Mattapan Trolley a little later, and about an hour later on Friday and Saturday nights.",
      },
      {
        question: "How much does the T cost?",
        answer:
          "One subway ride costs $2.40 with a CharlieCard, a CharlieTicket, a contactless card or phone, or cash. A 1-Day pass costs $11, a 7-Day pass $22.50 and a Monthly LinkPass $90. Children 11 and under ride free.",
      },
      {
        question: "What do inbound and outbound mean on the T?",
        answer:
          "Inbound means toward the four downtown stations near Boston Common, which are Park Street, State, Government Center and Downtown Crossing. Outbound means away from them.",
      },
    ],
  },
  {
    slug: "chicago-l-train-lines",
    city: "chicago",
    category: "guides",
    title: "Chicago L train lines and where they go",
    subtitle:
      "The Chicago L is the CTA train system, with eight color lines and 146 stations. See where each line goes, how the Loop works, hours, fares and how to ride.",
    description:
      "The Chicago L is the CTA train system, with eight color lines and 146 stations. See where each line goes, how the Loop works, hours, fares and how to ride.",
    imageAlt:
      "A Brown Line L train to Kimball on the Loop elevated tracks, with downtown buildings on both sides",
    date: "2026-11-28",
    displayDate: "November 28, 2026",
    updated: "2026-11-28",
    displayUpdated: "November 28, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "the-l", label: "The L" },
      { id: "lines", label: "Eight lines" },
      { id: "loop", label: "The Loop" },
      { id: "subway", label: "Subway" },
      { id: "destinations", label: "Destinations" },
      { id: "hours", label: "Hours" },
      { id: "fares", label: "Fares" },
      { id: "riding", label: "Riding" },
      { id: "most-ridden", label: "Most logged" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the L train in Chicago?",
        answer:
          "The L is Chicago's train system, run by the Chicago Transit Authority. The name is short for elevated. It has eight lines named for colors and 146 stations in Chicago and nearby suburbs, on elevated tracks, in subways and at ground level.",
      },
      {
        question: "What are the Chicago L train lines?",
        answer:
          "There are eight, the Red, Blue, Brown, Green, Orange, Pink, Purple and Yellow Lines. The Red and Blue Lines run 24 hours a day and go through downtown in subways. The Brown, Green, Orange and Pink Lines use the elevated Loop downtown, and so does the Purple Line in weekday rush periods. The Yellow Line runs between Skokie and Howard.",
      },
      {
        question: "Does Chicago have a subway?",
        answer:
          "Yes. The CTA counts 11.4 miles of subway. Downtown, the Red Line runs under State Street and the Blue Line under Dearborn Street. The rest of the L runs on elevated tracks, on embankments or at ground level.",
      },
      {
        question: "How much does the L train cost in Chicago?",
        answer:
          "$2.50 for one ride when you tap a Ventra card, a contactless bank card or your phone. Getting on at O'Hare costs $5. Up to two more rides within two hours are free. A 1-Day pass costs $5 and a 30-Day pass costs $75.",
      },
      {
        question: "What is the Loop in Chicago?",
        answer:
          "The Loop is a rectangle of elevated track in downtown Chicago, about 2 miles around, that five L lines share. It opened on October 12, 1897 and has eight stations. One of them, State/Lake, is closed for rebuilding into 2029. Downtown Chicago goes by the same name.",
      },
    ],
  },
  {
    slug: "chicago-cta-bus-guide",
    city: "chicago",
    category: "guides",
    title: "Chicago CTA bus routes, fares and how to ride",
    subtitle:
      "The CTA runs 127 bus routes in Chicago and nearby suburbs, and a ride costs $2.25. How route numbers work, how to pay, Bus Tracker, Owl buses and bikes.", description:
      "The CTA runs 127 bus routes in Chicago and nearby suburbs, and a ride costs $2.25. How route numbers work, how to pay, Bus Tracker, Owl buses and bikes.",
    imageAlt:
      "A CTA bus passing under the Chicago Theatre marquee on State Street on a sunny day",
    date: "2026-11-28",
    displayDate: "November 28, 2026",
    updated: "2026-11-28",
    displayUpdated: "November 28, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "system", label: "The system" },
      { id: "route-numbers", label: "Route numbers" },
      { id: "riding", label: "Riding" },
      { id: "fares", label: "Fares" },
      { id: "tracker", label: "Bus Tracker" },
      { id: "frequent", label: "Frequent routes" },
      { id: "owl", label: "Owl buses" },
      { id: "bikes", label: "Bikes" },
      { id: "busiest", label: "Busiest routes" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How much is the CTA bus fare?",
        answer:
          "$2.25 when you tap a Ventra card, a contactless bank card or your phone. Paying cash on the bus costs $2.50. With a card, up to two more rides within two hours are free.",
      },
      {
        question: "Can you pay cash on a CTA bus?",
        answer:
          "Yes. The cash fare is $2.50 and you need exact change, because the farebox gives none back. It takes $1 bills and most coins. A cash fare doesn't come with a transfer.",
      },
      {
        question: "What does the X on a CTA bus route mean?",
        answer:
          "An X marks an express route. The X9 and X49 make fewer stops than the regular 9 and 49, and the X4, X9 and X49 all run only in weekday rush periods. Nineteen other routes have Express in their name without the X.",
      },
      {
        question: "How do I know when the next CTA bus is coming?",
        answer:
          "Open the Arrivals tab in the Transit Stats app, which shows live arrival times for CTA bus stops. You can also use the CTA's Bus Tracker at ctabustracker.com, or text the word ctabus and your stop number to 41411. The stop number is printed at the bottom of the bus stop sign.",
      },
      {
        question: "Can you bring a bike on a CTA bus?",
        answer:
          "Yes. Every CTA bus has a bike rack on the front. Tell the driver before you load your bike. Folding bikes can come inside the bus. Divvy bikes aren't allowed on the CTA.",
      },
    ],
  },
  {
    slug: "ride-every-cta-l-station",
    city: "chicago",
    category: "guides",
    title: "How to ride every CTA L station in one day",
    subtitle:
      "The CTA counts 146 L stations on eight lines. The Guinness record for all of them is 8:58:55, and a $5 day pass covers it. Routes, costs and tracking.",
    description:
      "The CTA counts 146 L stations on eight lines. The Guinness record for all of them is 8:58:55, and a $5 day pass covers it. Routes, costs and tracking.",
    imageAlt:
      "A Quincy station sign on a dark wooden station house with an orange door, above the L platform",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "how-many", label: "Station count" },
      { id: "l-challenge", label: "Record times" },
      { id: "route", label: "The route" },
      { id: "cost", label: "Cost" },
      { id: "tracking", label: "Tracking" },
      { id: "method", label: "Our method" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How many L stations does the CTA have?",
        answer:
          "The CTA counts 146 L stations on eight lines. The station list it publishes on the City of Chicago's data portal comes to 144 when each station is counted once. One station, State/Lake on the Loop elevated, has been closed since January 5, 2026 for a rebuild the CTA says will run into 2029.",
      },
      {
        question: "What is the record for riding every CTA L station?",
        answer:
          "The Guinness World Record is 8 hours, 58 minutes and 55 seconds for all 146 stations, set by Joabe Bayer Barbosa, James Barbosa and Matthew Plese on November 10, 2025. Earlier L Challenge standings published by Streetsblog Chicago in 2019 list 8:40:03 by Bill Cash and Alex Pisarski for 145 stations, on a run where passing through a station counted.",
      },
      {
        question: "Can you ride every CTA L station in one day?",
        answer:
          "Yes. Record times reported since 2011 run from 8 hours 40 minutes to 9 hours 37 minutes. The 2019 record route used buses to get between lines, because the eight lines end at 11 places where no other line continues. State/Lake is closed into 2029, so for now nobody can get on or off there.",
      },
      {
        question: "How much does it cost to ride every CTA L station?",
        answer:
          "$5 with a 1-Day CTA/Pace Pass, which gives unlimited rides on CTA trains and buses for 24 hours from the first time you use it. Paying by the ride costs more: the regular fare is $2.50 on the L and $2.25 on a bus, with up to two more rides free within two hours.",
      },
      {
        question: "Is the State/Lake L station open?",
        answer:
          "No. State/Lake on the Loop elevated closed on January 5, 2026 for reconstruction that the CTA says will run into 2029. The CTA sends riders to Clark/Lake or Washington/Wabash instead.",
      },
    ],
  },
  {
    slug: "which-cta-lines-run-24-hours",
    city: "chicago",
    category: "guides",
    title: "Which CTA lines run 24 hours?",
    subtitle:
      "Two CTA train lines run 24 hours a day: the Red and Blue Lines. The other six stop overnight, and 17 bus routes run all night. Last trains for each line.",
    description:
      "Two CTA train lines run 24 hours a day: the Red and Blue Lines. The other six stop overnight, and 17 bus routes run all night. Last trains for each line.",
    imageAlt:
      "An empty Red Line subway platform at Harrison, with signs pointing to 95th/Dan Ryan and Howard",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "all-night-trains", label: "24-hour trains" },
      { id: "last-trains", label: "Last trains" },
      { id: "owl-buses", label: "Owl buses" },
      { id: "airports", label: "Airports" },
      { id: "holidays", label: "Holidays" },
      { id: "method", label: "Our method" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "Which CTA lines run 24 hours?",
        answer:
          "The Red Line and the Blue Line. Both run at all times, every day: the Red Line between Howard and 95th/Dan Ryan, and the Blue Line between O'Hare and Forest Park. The other six train lines stop overnight.",
      },
      {
        question: "What time do CTA trains stop running?",
        answer:
          "It depends on the line. The Red and Blue Lines don't stop. The last Yellow Line trains leave Howard at 11:00 p.m. and Dempster-Skokie at 11:15 p.m. On the Green, Pink and Orange Lines the last trains leave between 12:45 and 1:30 a.m., and the last Brown Line train leaves the Loop at 2:05 a.m. (1:35 a.m. on Sunday and holiday nights). The last Purple Line train leaves Linden at 1:35 a.m., or 2:05 a.m. on Friday and Saturday nights. The last one from Howard to Linden leaves between 1:10 and 1:50 a.m., depending on the night.",
      },
      {
        question: "Which CTA buses run 24 hours?",
        answer:
          "Seventeen CTA bus routes have overnight Owl service: 4, N5, 9, 20, 22, 34, 49, 53, 55, 60, 62, 63, 66, 77, 79, 81 and 87. Six of them (20, 22, 34, 49, 63 and 81) run their regular route at all times. Most of the others cover a shorter stretch overnight, and the N5 runs only at night.",
      },
      {
        question: "Does the Blue Line run to O'Hare all night?",
        answer:
          "Yes. The Blue Line runs between O'Hare and Forest Park at all times, every day.",
      },
      {
        question: "Does the Orange Line run to Midway all night?",
        answer:
          "No. The last Orange Line train leaves the Loop for Midway at 1:30 a.m. On weekdays the first train leaves Midway at 3:30 a.m. and the first one leaves the Loop for Midway at 3:55 a.m. Both are half an hour later on Saturdays and an hour later on Sundays and holidays. Overnight, the 62 Archer's Owl buses run between State/Washington downtown and Midway Airport.",
      },
    ],
  },
  {
    slug: "longest-cta-bus-routes-train-lines",
    city: "chicago",
    category: "cta-data",
    title: "The longest CTA bus routes and train lines",
    subtitle:
      "The longest CTA bus route is the 26 South Shore Express at about 18.9 miles. The longest train line is the Blue Line at 27.6 miles. See the top ten.",
    description:
      "The longest CTA bus route is the 26 South Shore Express at about 18.9 miles. The longest train line is the Blue Line at 27.6 miles. See the top ten.",
    imageAlt:
      "An L train stopped at a rain-soaked elevated platform under a gray sky",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "longest-bus-routes", label: "Bus routes" },
      { id: "all-day-routes", label: "All day" },
      { id: "train-lines", label: "Train lines" },
      { id: "blue-line", label: "Blue Line" },
      { id: "red-line", label: "Red Line" },
      { id: "shortest-line", label: "Shortest line" },
      { id: "method", label: "Our method" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the longest CTA bus route?",
        answer:
          "The 26 South Shore Express, at about 18.9 miles each way between 103rd/Stony Island and Chicago Avenue in Streeterville. It runs on weekdays only. The longest routes that run all day, every day are the 9 Ashland at about 17.4 miles and the 53 Pulaski at about 17. These are our own measurements on the City of Chicago's route map.",
      },
      {
        question: "What is the longest CTA train line?",
        answer:
          "The Blue Line, at about 27.6 miles from O'Hare to Forest Park. The Red Line is second at about 21.9 miles from Howard to 95th/Dan Ryan.",
      },
      {
        question: "How long is the CTA Red Line?",
        answer:
          "About 21.9 miles from Howard to 95th/Dan Ryan, with 33 stations. The CTA's Red Line Extension will add 5.5 miles and four stations, south to 130th Street.",
      },
      {
        question: "What is the shortest CTA train line?",
        answer:
          "The Yellow Line, at about 4.9 miles between Dempster-Skokie and Howard, with three stations. Outside weekday rush periods the Purple Line covers less ground, about 3.9 miles between Linden and Howard.",
      },
      {
        question: "How many bus routes and train lines does the CTA have?",
        answer:
          "The CTA says it runs 127 bus routes covering 1,526 route miles, and eight train lines on 224.1 miles of track.",
      },
    ],
  },
  {
    slug: "best-cta-apps",
    city: "chicago",
    category: "guides",
    title: "Best CTA apps in 2026, and what each is for",
    subtitle:
      "The best CTA apps in 2026 and what each is for: Ventra for fares, Transit and Transit Stop for arrival times, Citymapper and Google Maps for directions.",
    description:
      "The best CTA apps in 2026 and what each is for: Ventra for fares, Transit and Transit Stop for arrival times, Citymapper and Google Maps for directions.",
    imageAlt:
      "A CTA train at the snow-covered Adams/Wabash station while riders wait on the platform",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "at-a-glance", label: "The apps" },
      { id: "ventra", label: "Ventra" },
      { id: "transit", label: "Transit" },
      { id: "transit-stop", label: "Transit Stop" },
      { id: "directions", label: "Directions" },
      { id: "transit-stats", label: "Transit Stats" },
      { id: "cta-app", label: "CTA app" },
      { id: "method", label: "Our method" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the best app for the CTA?",
        answer:
          "It depends on what you need. Ventra is the CTA's official app and handles your fare. Transit and Transit Stop are built around arrival times, Citymapper and Google Maps give directions, and Transit Stats keeps a record of the rides you take. All six are free to download.",
      },
      {
        question: "Does the CTA have an official app?",
        answer:
          "Yes. The Ventra app is published by the Chicago Transit Authority. It handles fares and passes, sells Metra mobile tickets, and shows arrival times for the CTA, Metra and Pace. The CTA's Bus Tracker and Train Tracker are web pages, and both also work by text message.",
      },
      {
        question: "Which apps show CTA bus and train arrival times?",
        answer:
          "Ventra, Transit, Transit Stop and Transit Stats all show CTA arrival times. Citymapper gives live wait times as part of its directions. In Google Maps, some stations show real-time departures and others show a schedule.",
      },
      {
        question: "Is the Transit app free?",
        answer:
          "Transit is free to download. The trip planner, GO and departure times for at least three lines, plus every line with a stop near you, stay free. Royale, the paid subscription, adds future departure times and vehicle tracking for any line. It costs around $5 a month or $25 a year.",
      },
      {
        question: "Is there an app that tracks my CTA rides?",
        answer:
          "Transit Stats is a free iPhone app that logs your CTA rides. It suggests your line and stops, measures the distance with GPS, and totals your rides, distance and time. It doesn't connect to Ventra, and there is no Android version.",
      },
    ],
  },
  {
    slug: "cta-ventra-ride-history",
    city: "chicago",
    category: "guides",
    title: "How to see your CTA and Ventra ride history",
    subtitle:
      "How to see your Ventra ride history in the Ventra app or at ventrachicago.com, why a ride can be missing, and how to keep a full CTA ride history.",
    description:
      "How to see your Ventra ride history in the Ventra app or at ventrachicago.com, why a ride can be missing, and how to keep a full CTA ride history.",
    imageAlt:
      "A rider walking toward the glass entrance of the Logan Square Blue Line station on a snowy night",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "ventra-history", label: "Ventra history" },
      { id: "register", label: "Register card" },
      { id: "missing-rides", label: "Missing rides" },
      { id: "how-far-back", label: "History limit" },
      { id: "bank-cards", label: "Bank cards" },
      { id: "fare-record", label: "Fare records" },
      { id: "full-history", label: "Full history" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How do I see my Ventra ride history?",
        answer:
          "Sign in to your Ventra account in the Ventra app or at ventrachicago.com. In the app, open My Ventra Cards, which shows the ride and transaction history for the cards registered to your account. A card bought at a vending machine or a store has to be registered first.",
      },
      {
        question: "How far back does Ventra ride history go?",
        answer:
          "Ventra doesn't publish a limit. Its terms say only that a registered account gets access to a longer transaction history than an unregistered one. For older rides, call Ventra customer service at 1-877-669-8368.",
      },
      {
        question: "Why isn't my ride showing in my Ventra history?",
        answer:
          "Ventra says a ride can take up to 20 minutes to appear, because the reader has to send the tap to Ventra's servers first. A ride also won't appear if you paid with a contactless bank card, or a bank card in Apple Pay or Google Pay, instead of your Ventra Card, or if the card isn't registered to the account you're signed in to.",
      },
      {
        question: "Can I see my CTA ride history if I pay with a credit card or Apple Pay?",
        answer:
          "Not in a Ventra account, for now. Ventra lists registering a transit account to a bank card as coming soon. That leaves your bank statement, which shows the fares charged, sometimes grouped into one charge. A Ventra Card on your iPhone or Apple Watch, or in Google Pay, is different: it has to be registered, so its rides are in your Ventra account.",
      },
      {
        question: "Does Ventra history show where I got off or how far I rode?",
        answer:
          "No. The CTA has you pay only when you board a bus or enter a station. With no tap on the way out, the fare system has no exit stop, distance or ride time to record. A ride tracker such as Transit Stats logs those as you ride.",
      },
    ],
  },
  {
    slug: "cta-ridership-by-year",
    city: "chicago",
    category: "cta-data",
    title: "Chicago CTA ridership by year, 1988 to 2026",
    subtitle:
      "CTA ridership by year, 1988 to 2026. The CTA carried 338.0 million rides in 2025, down from 545.6 million in 2012 and up from 196.0 million in 2021.",
    description:
      "CTA ridership by year, 1988 to 2026. The CTA carried 338.0 million rides in 2025, down from 545.6 million in 2012 and up from 196.0 million in 2021.",
    imageAlt:
      "A CTA 29 State bus on a wet, nearly empty street in downtown Chicago under an overcast sky",
    date: "2026-11-22",
    displayDate: "November 22, 2026",
    updated: "2026-11-22",
    displayUpdated: "November 22, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "by-year", label: "By year" },
      { id: "earlier-years", label: "Earlier years" },
      { id: "peak-years", label: "Peak years" },
      { id: "bus-vs-rail", label: "Bus, rail" },
      { id: "pandemic", label: "Pandemic recovery" },
      { id: "2025-recount", label: "2025 recount" },
      { id: "2026-ridership", label: "2026 ridership" },
      { id: "daily-ridership", label: "Daily ridership" },
      { id: "counting-rides", label: "Counting rides" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the CTA's annual ridership?",
        answer:
          "The CTA carried 338.0 million rides in 2025: 199.6 million on buses and 138.4 million on the L. From January through September 2026 it carried 262.0 million, up 2.7% from the same months of 2025.",
      },
      {
        question: "When did CTA ridership peak?",
        answer:
          "In the City of Chicago's data, which starts in 1988, the highest year is 1988 with 604.5 million rides. The highest year after 1990 is 2012, with 545.6 million. Rail ridership peaked in 2015 at 241.7 million.",
      },
      {
        question: "How many people ride the CTA each day?",
        answer:
          "From January through September 2026 the CTA averaged about 1.07 million rides on a weekday, 790,000 on a Saturday and 613,000 on a Sunday or holiday. These are boardings, so a trip with a transfer counts more than once.",
      },
      {
        question: "Has CTA ridership recovered from the pandemic?",
        answer:
          "Not fully. In 2025 the CTA carried 74% of its 2019 ridership, with buses at 84% and trains at 63%. Part of that comes from a new counting method the CTA adopted for 2025. On its original count, 2025 was about 70% of 2019.",
      },
      {
        question: "Why did CTA ridership jump in 2025?",
        answer:
          "Mostly because the CTA changed how it counts. In March 2026 it restated 2025 from 319.2 million rides to 338.0 million, adding 18.9 million. That alone is about two thirds of the increase of 28.8 million rides over 2024.",
      },
    ],
  },
  {
    slug: "busiest-cta-stations-bus-routes",
    city: "chicago",
    category: "cta-data",
    title: "The busiest CTA stations and bus routes in 2026",
    subtitle:
      "Clark/Lake is the busiest CTA station and the 9 Ashland the busiest bus route in 2026. See the top 10 busiest CTA stations and bus routes.",
    description:
      "Clark/Lake is the busiest CTA station and the 9 Ashland the busiest bus route in 2026. See the top 10 busiest CTA stations and bus routes.",
    imageAlt:
      "Riders waiting at night on the State/Lake L platform in Chicago's Loop, with the Chicago Theatre's marquee sign above",
    date: "2026-11-06",
    displayDate: "November 6, 2026",
    updated: "2026-11-06",
    displayUpdated: "November 6, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "2026-ridership", label: "2026 ridership" },
      { id: "busiest-stations", label: "Busiest stations" },
      { id: "clark-lake-jump", label: "Clark/Lake jump" },
      { id: "busiest-routes", label: "Busiest routes" },
      { id: "biggest-gains", label: "Biggest gains" },
      { id: "our-riders", label: "Our riders" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "What is the busiest CTA station?",
        answer:
          "Clark/Lake, with 2.66 million entries from January through August 2026. The Red Line's Lake station is second with 2.35 million, and O'Hare on the Blue Line is third with 2.22 million.",
      },
      {
        question: "What is the busiest CTA bus route?",
        answer:
          "The 9 Ashland, with 4.27 million rides from January through August 2026, followed by the 53 Pulaski at 3.91 million and the 79 79th at 3.84 million.",
      },
      {
        question: "Why is Clark/Lake so busy in 2026?",
        answer:
          "The nearby State/Lake elevated station closed on January 5, 2026, for a three-year rebuild, and the CTA sent its riders to Clark/Lake and Washington/Wabash. The two stations gained about 1.25 million entries between them compared with the same months of 2025.",
      },
      {
        question: "Is O'Hare one of the busiest CTA stations?",
        answer:
          "Yes. The Blue Line's O'Hare station is the third busiest on the CTA by total entries, with 2.22 million from January through August 2026, about 9,500 on an average weekday.",
      },
    ],
  },
  {
    slug: "cta-ohare-midway-airport",
    city: "chicago",
    category: "guides",
    title: "How to get to O'Hare and Midway on the CTA",
    subtitle:
      "Take the Blue Line to O'Hare or the Orange Line to Midway. Travel times, the $2.50 and $5 fares, hours, and how to find the train at each airport.",
    description:
      "Take the Blue Line to O'Hare or the Orange Line to Midway. Travel times, the $2.50 and $5 fares, hours, and how to find the train at each airport.",
    imageAlt:
      "Travelers walking through a gate concourse at Chicago O'Hare International Airport",
    date: "2026-11-06",
    displayDate: "November 6, 2026",
    updated: "2026-11-06",
    displayUpdated: "November 6, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "overview", label: "Overview" },
      { id: "to-ohare", label: "To O'Hare" },
      { id: "to-midway", label: "To Midway" },
      { id: "taxi-rideshare", label: "Taxi, rideshare" },
      { id: "paying", label: "Paying" },
      { id: "how-busy", label: "How busy" },
      { id: "before-going", label: "Before going" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "How much does the CTA cost from O'Hare?",
        answer:
          "$5 (full fare) when you board the Blue Line at O'Hare. The trip to O'Hare costs the regular $2.50 L fare. A 1-, 3-, 7-, or 30-day pass covers the O'Hare fare at no extra charge.",
      },
      {
        question: "How long does the Blue Line take from O'Hare to downtown?",
        answer:
          "About 40 to 45 minutes, according to the CTA. The Blue Line runs 24 hours a day, seven days a week.",
      },
      {
        question: "How do I get from Midway to downtown on the CTA?",
        answer:
          "Take the Orange Line. It takes about 20 to 25 minutes and costs $2.50 with a contactless card, phone, or Ventra card. The station is just east of the terminal, connected by an enclosed walkway. Trains run from about 3:30 a.m. on weekdays until about 1 a.m.; overnight, the N62 Archer bus runs between Midway and downtown.",
      },
      {
        question: "Where is the CTA station at O'Hare?",
        answer:
          "On the lower level, connected directly to Terminals 1, 2, and 3. Follow the signs for CTA Trains or Trains to City. For Terminal 5, ride the free Airport Transit System train between Terminal 5 and Terminal 2.",
      },
    ],
  },
  {
    slug: "cta-ridership-growth-2026",
    city: "chicago",
    category: "cta-data",
    title: "Chicago CTA ridership continues to grow in 2026",
    subtitle:
      "CTA ridership is up 2.6% in 2026 through August, with every month beating 2025. The latest Chicago transit ridership data, the CTA's 2025 recount, and what's next.",
    description:
      "CTA ridership is up 2.6% in 2026 through August, with every month beating 2025. See the latest Chicago transit ridership data and the CTA's 2025 recount.",
    imageAlt:
      "CTA L train traveling on an elevated track through Chicago's Loop, framed by historic Loop architecture and the steel bridge truss below",
    date: "2026-06-09",
    displayDate: "June 9, 2026",
    updated: "2026-11-05",
    displayUpdated: "November 5, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "2026-ridership", label: "2026 ridership" },
      { id: "monthly-growth", label: "Monthly growth" },
      { id: "rail-growth", label: "Rail growth" },
      { id: "weekend-ridership", label: "Weekend ridership" },
      { id: "busiest-days", label: "Busiest days" },
      { id: "2025-recap", label: "2025 recap" },
      { id: "chicago-region", label: "Chicago region" },
      { id: "nita", label: "NITA" },
      { id: "for-riders", label: "For riders" },
      { id: "sources", label: "Sources" },
    ],
    faqs: [
      {
        question: "Is CTA ridership going up in 2026?",
        answer:
          "Yes. The CTA carried 230.0 million rides from January through August 2026, up 2.6% from the same months of 2025, and every month so far has beaten its 2025 total. Rail is up 3.7% and bus is up 1.9%.",
      },
      {
        question: "How many people ride the CTA each day?",
        answer:
          "The CTA averaged about 1.06 million rides per weekday from January through August 2026, and about 689,000 rides on weekends and holidays. Wednesday is the busiest day, averaging 1.10 million rides.",
      },
      {
        question: "How many rides did the CTA have in 2025?",
        answer:
          "338.0 million. The CTA originally reported 319.2 million rides for 2025, then restated the total in March 2026 after switching to a new counting method that uses its new cash fareboxes and automatic passenger counters. Bus ridership was 199.6 million and rail ridership was 138.4 million.",
      },
      {
        question: "Is CTA ridership back to pre-pandemic levels?",
        answer:
          "Not fully. In June 2026 the CTA reported that weekend ridership has surpassed pre-COVID levels and bus ridership is at 90% of pre-COVID levels. Rail ridership is further behind, at about two-thirds of 2019 levels through August 2026.",
      },
      {
        question: "What is NITA?",
        answer:
          "The Northern Illinois Transit Authority (NITA) replaced the Regional Transportation Authority (RTA) on September 1, 2026, as the agency overseeing the CTA, Metra, and Pace. The NITA Act, signed in December 2025, brings about $1.5 billion a year in new transit funding, according to the governor's office.",
      },
    ],
  },
  {
    slug: "most-popular-cta-stops-lines",
    city: "chicago",
    category: "app-data",
    title: "Chicago's most popular CTA stops and lines",
    subtitle:
      "The most popular CTA stops and train lines in Chicago, based on 48,000+ real tracked rides across the L and bus network through October 2026.",
    description:
      "The most popular CTA stops and train lines in Chicago, based on 48,000+ real tracked rides across the L and bus network through October 2026.",
    imageAlt:
      "Riders on an underground CTA subway platform as a Chicago L train pulls in",
    date: "2026-03-10",
    displayDate: "March 10, 2026",
    updated: "2026-11-05",
    displayUpdated: "November 5, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "train-lines", label: "Train lines" },
      { id: "bus-routes", label: "Bus routes" },
      { id: "top-stops", label: "Top stops" },
      { id: "our-data", label: "Our data" },
    ],
    faqs: [
      {
        question: "What is the busiest CTA L line?",
        answer:
          "The Red Line. Transit Stats riders tracked 10,407 Red Line rides through October 2026, about two-thirds more than the second-place Brown Line at 6,237 rides, followed by the Blue, Purple, and Green Lines.",
      },
      {
        question: "What is the busiest CTA station?",
        answer:
          "Belmont, with 5,307 visits (rides starting or ending there) among Transit Stats riders, more than double second-place Fullerton at 2,480. Belmont is a transfer point for the Red, Brown, and Purple Lines in Lakeview.",
      },
      {
        question: "What is the most popular CTA bus route?",
        answer:
          "The 77 Belmont and 36 Broadway are nearly tied, with 1,712 and 1,691 tracked rides through October 2026. The 151 Sheridan, 22 Clark, and 8 Halsted round out the top five.",
      },
    ],
  },
  {
    slug: "co2-savings-cta-riders",
    city: "chicago",
    category: "app-data",
    title: "How much CO2 do CTA riders actually save?",
    subtitle:
      "We analyzed 48,000+ CTA rides to measure the real CO2 impact of riding public transit in Chicago. Here's how much carbon CTA riders actually save.",
    description:
      "We analyzed 48,000+ CTA rides to measure the real CO2 impact of riding transit in Chicago. Riders have saved 52,073 kg of CO2, about 1.1 kg per ride.",
    imageAlt:
      "CTA L train at an elevated station platform with the Chicago skyline in the distance",
    date: "2026-03-10",
    displayDate: "March 10, 2026",
    updated: "2026-11-05",
    displayUpdated: "November 5, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "the-numbers", label: "The numbers" },
      { id: "train-bus", label: "Train, bus" },
      { id: "the-calculation", label: "The calculation" },
      { id: "your-number", label: "Your number" },
      { id: "for-chicago", label: "For Chicago" },
    ],
    faqs: [
      {
        question: "How much CO2 does riding the CTA save?",
        answer:
          "About 1.1 kg (2.4 pounds) of CO2 per ride on average. Across 48,306 rides tracked in Transit Stats through October 2026, CTA riders saved 52,073 kg of CO2, roughly the same as taking 12 cars off the road for a year.",
      },
      {
        question: "Does the CTA train or bus save more CO2?",
        answer:
          "The train. Transit Stats credits 0.2 kg of CO2 saved per kilometer on the L and 0.15 kg per kilometer on the bus, because electric trains carry more passengers per trip.",
      },
      {
        question: "How does Transit Stats calculate CO2 savings?",
        answer:
          "Each ride's distance is multiplied by a per-kilometer factor: 0.2 kg of CO2 for train rides and 0.15 kg for bus rides. A typical 3.6-mile CTA ride saves about 1 kg of CO2.",
      },
    ],
  },
  {
    slug: "cta-ridership-data",
    city: "chicago",
    category: "app-data",
    title: "Chicago CTA ridership by the numbers",
    subtitle:
      "Real CTA ridership data from thousands of Chicago riders and 48,000+ trips. How Chicagoans commute, which routes dominate, and what the data reveals.",
    description:
      "Real CTA ridership data from 48,000+ tracked trips through October 2026. How Chicagoans commute, which routes dominate, and what the data reveals.",
    imageAlt:
      "CTA L train rounding a curve on the elevated tracks between brick buildings in Chicago's Loop",
    date: "2026-03-10",
    displayDate: "March 10, 2026",
    updated: "2026-11-05",
    displayUpdated: "November 5, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "big-picture", label: "Big picture" },
      { id: "train-riders", label: "Train riders" },
      { id: "north-side", label: "North Side" },
      { id: "12-000-hours", label: "12,000 hours" },
      { id: "whats-added", label: "What's added" },
      { id: "our-data", label: "Our data" },
    ],
    faqs: [
      {
        question: "How long is the average CTA trip?",
        answer:
          "About 15 minutes and 3.6 miles, based on 48,306 rides tracked in Transit Stats through October 2026. Together those rides covered 175,143 miles and 12,298 hours on the CTA.",
      },
      {
        question: "Do more people ride the CTA train or the bus?",
        answer:
          "System-wide, the bus: buses carried about 59% of CTA rides in 2026. Among Transit Stats riders the split flips to 55% train and 45% bus, because the app's live GPS tracking works especially well on fixed rail routes.",
      },
      {
        question: "Where does this CTA ridership data come from?",
        answer:
          "From Transit Stats, a free CTA tracker app. The figures count every completed ride logged in the app through October 31, 2026, both live-tracked and manually added, rather than turnstile counts or fare transactions.",
      },
    ],
  },
  {
    slug: "cta-rush-hour-data",
    city: "chicago",
    category: "app-data",
    title: "What time is rush hour in Chicago? CTA data",
    subtitle:
      "Rush hour on the CTA runs from about 6 to 9am and from 3 to 7pm, and 5pm is the busiest hour of the day. Hour by hour data from 48,000+ tracked rides through October 2026.",
    description:
      "Rush hour on the CTA in Chicago runs about 6 to 9am and 3 to 7pm, and 5pm is the busiest hour. Hour by hour data from 48,000+ tracked rides.",
    imageAlt:
      "CTA L train on the elevated tracks above a downtown Chicago street, with pedestrians on the sidewalk below",
    date: "2026-03-11",
    displayDate: "March 11, 2026",
    updated: "2026-12-02",
    displayUpdated: "December 2, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "rush-hour-times", label: "Rush hours" },
      { id: "evening-rush", label: "Evening rush" },
      { id: "why-evening", label: "Why evening" },
      { id: "busiest-day", label: "Busiest day" },
      { id: "takeaways", label: "Takeaways" },
    ],
    faqs: [
      {
        question: "What time is rush hour on the CTA?",
        answer:
          "The evening rush runs from about 3pm to 7pm and peaks at 5pm, the single busiest hour. The morning rush runs from 6am to 9am and peaks at 8am. Among 48,306 tracked Transit Stats rides, the 5pm hour was about 37% busier than 8am.",
      },
      {
        question: "What is the busiest day of the week on the CTA?",
        answer:
          "Midweek. Tuesday is the busiest day for Transit Stats riders, followed by Wednesday and Thursday. System-wide CTA data for 2026 shows the same peak, with Wednesday averaging the most rides at about 1.10 million.",
      },
      {
        question: "When is the CTA least crowded?",
        answer:
          "Early morning before 7am and late evening after 9pm are the quietest times to ride, and Sunday is the quietest day of the week.",
      },
    ],
  },
  {
    slug: "cta-commute-pairs",
    city: "chicago",
    category: "app-data",
    title: "Chicago's most common CTA commute routes",
    subtitle:
      "The most popular CTA commute routes in Chicago, from 48,000+ tracked rides through October 2026. See the top origin-destination pairs for trains and buses across the city.",
    description:
      "The most common CTA commute routes in Chicago, from 48,000+ tracked rides through October 2026. See the top stop-to-stop pairs for trains and buses.",
    imageAlt:
      "CTA L trains at an elevated Loop station framed by downtown Chicago high-rises",
    date: "2026-03-11",
    displayDate: "March 11, 2026",
    updated: "2026-11-05",
    displayUpdated: "November 5, 2026",
    author: "Charles from Transit Stats",
    sections: [
      { id: "top-commutes", label: "Top commutes" },
      { id: "red-line", label: "Red Line" },
      { id: "bus-commutes", label: "Bus commutes" },
      { id: "belmont", label: "Belmont" },
      { id: "longest-commutes", label: "Longest commutes" },
      { id: "our-data", label: "Our data" },
    ],
    faqs: [
      {
        question: "What is the most common CTA commute?",
        answer:
          "Belmont to Chicago on the Red Line, with 220 tracked rides through October 2026, followed by Belmont to Grand (203) and Bryn Mawr to Belmont (196), also on the Red Line. 8 of the top 15 commutes are on the Red Line.",
      },
      {
        question: "Which CTA line has the longest average ride?",
        answer:
          "The Orange Line, at 6.8 miles per ride, followed by the Blue Line at 5.9 miles. Both connect the Loop to Chicago's airports. Pink Line rides are the shortest at 2.9 miles.",
      },
      {
        question: "Why does Belmont show up in so many CTA commutes?",
        answer:
          "Belmont appears in 8 of the top 15 commute pairs. It's a transfer point for the Red, Brown, and Purple Lines, plus the 77 Belmont bus, which makes it the busiest hub for Transit Stats riders.",
      },
    ],
  },
];
