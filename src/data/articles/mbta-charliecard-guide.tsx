import Link from "next/link";
import StatGrid from "@/components/charts/StatGrid";
import DataTable from "@/components/charts/DataTable";

// Everything here is from mbta.com, read in December 2026: the CharlieCard,
// CharlieTicket, Charlie Service Center, tap to ride, subway, bus, Commuter
// Rail and ferry fare, transfers, reduced fare and online services pages,
// plus the MBTA's November 2023 MyCharlie announcement. Where mbta.com pages
// disagree with each other (which door to tap at on a bus, and whether a
// stored value CharlieTicket gets transfers), this article follows the
// fare page for that mode or leaves the point out.
const glance = [
  { value: "$2.40", label: "Subway fare on a CharlieCard" },
  { value: "$1.70", label: "Local bus fare on a CharlieCard" },
  { value: "2 hours", label: "To transfer and pay only the highest fare" },
  { value: "Free", label: "For children 11 and under" },
];

const passPrices = [
  { name: "1-Day Pass", value: "$11.00" },
  { name: "7-Day Pass", value: "$22.50" },
  { name: "Monthly LinkPass", value: "$90.00" },
  { name: "Monthly Local Bus Pass", value: "$55.00" },
];

const reducedFares = [
  { name: "Subway", value: "$1.10" },
  { name: "Local bus", value: "$0.85" },
  { name: "7-Day Pass", value: "$10.00" },
  { name: "Monthly LinkPass", value: "$30.00" },
];

export default function ArticleContent() {
  return (
    <>
      <p>
        A CharlieCard is the MBTA&rsquo;s reusable plastic fare card. You can
        get one at no extra cost from the original fare machines in most subway
        stations,
        or free at the Charlie Service Center downtown or any Boston Public
        Library. Load it with money or a pass, then tap it at the subway gate
        or on the bus. A ride costs $2.40 on the subway and $1.70 on a local
        bus, and a bus and subway trip within two hours costs no more than
        $2.40 in all.
      </p>
      <p>
        <Link href="/">Transit Stats</Link> doesn&rsquo;t need your
        CharlieCard. We built it so riders can log every MBTA trip, however
        they pay.
      </p>

      <h2 id="at-a-glance">The CharlieCard at a&nbsp;glance</h2>
      <StatGrid stats={glance} />

      <h2 id="ways-to-pay">CharlieCard, CharlieTicket or&nbsp;contactless</h2>
      <p>
        Besides cash on buses and at street level Green Line stops, there are
        three ways to pay on the subway and buses, and they all cost the same
        per ride.
      </p>
      <ul>
        <li>
          <strong>A CharlieCard</strong> is plastic and lasts for years. It
          works on the subway, buses and the Silver Line and holds money or a
          pass. It doesn&rsquo;t work on the ferry, or on Commuter Rail except
          on the Fairmount Line inside Zone 1A or on a card printed with a
          monthly Commuter Rail pass.
        </li>
        <li>
          <strong>A CharlieTicket</strong> is printed by the fare machine. It
          can hold subway, bus, Commuter Rail or ferry tickets and passes. Money
          stored on a CharlieTicket gets limited or no transfers and expires 18
          months after you buy it.
        </li>
        <li>
          <strong>Contactless</strong> means tapping a credit or debit card, or
          a phone or watch with Apple Wallet, Google Wallet or Samsung Pay. It
          works on the subway, buses, the Silver Line, the Mattapan Trolley and
          the ferry, but not on Commuter Rail. It can&rsquo;t hold a pass.
        </li>
      </ul>
      <p>
        If you ride often or want a pass, get a CharlieCard. For a few rides,
        tapping your own bank card or phone is simplest.
      </p>

      <h2 id="where-to-get">Where to get a&nbsp;CharlieCard</h2>
      <ul>
        <li>
          <strong>The original fare machines</strong> in most subway stations
          give out CharlieCards at no extra cost. A few don&rsquo;t, including
          the ones at the Museum of Fine Arts and Fenway Park. Some busy
          stations also have new Charlie fare machines, which are only for
          people testing the new card and don&rsquo;t give out or load
          today&rsquo;s CharlieCards.
        </li>
        <li>
          <strong>MBTA staff</strong> hand them out at most subway stations
          and some bus stations.
        </li>
        <li>
          <strong>Any Boston Public Library</strong> gives out free blank
          CharlieCards, and so do some Boys &amp; Girls Clubs and partner
          organizations.
        </li>
        <li>
          <strong>The Charlie Service Center</strong> at 296 Washington Street,
          between Milk and Water Streets near Downtown Crossing, gives out free
          cards too. It&rsquo;s open Tuesday to Friday from half past 8 to 5
          and closed on holidays. Monday mornings are for reduced fare
          appointments only.
        </li>
      </ul>
      <p>
        The Service Center also sells passes, moves money between cards,
        replaces damaged or expired cards and handles reduced fare
        applications.
      </p>

      <h2 id="add-money">How to add money or a&nbsp;pass</h2>
      <ul>
        <li>
          <strong>At an original fare machine</strong>, with a credit or debit
          card, contactless, cash or an EBT card. That&rsquo;s also where to
          check your balance. You can&rsquo;t add money or check your balance
          online.
        </li>
        <li>
          <strong>At the Charlie Service Center</strong> or a retail store
          that sells CharlieCards.
        </li>
        <li>
          <strong>On the bus</strong>, with up to $20 in coins or bills at the
          fare box. You can&rsquo;t buy a pass there.
        </li>
      </ul>

      <h2 id="passes">CharlieCard passes and&nbsp;prices</h2>
      <DataTable columns={["Pass", "Price"]} rows={passPrices} />
      <p>
        The 1-Day, 7-Day and LinkPass cover the subway, buses and the Silver
        Line. The Local Bus Pass covers local and express buses and the SL4
        and SL5. On a CharlieCard a 1-Day or 7-Day pass starts the first time
        you use it. On a CharlieTicket it starts when you buy it. Monthly
        passes go on sale on the 15th of the month before.
      </p>

      <h2 id="transfers">Tapping and&nbsp;transfers</h2>
      <p>
        Tap your CharlieCard on the target on the subway gate or the bus fare
        box. At street level Green Line and Mattapan stops, tap the fare box
        by the front door. The Green Line Extension stations, from Lechmere
        out to Union Square and Medford/Tufts, have no gates, so tap your card
        at the fare machine and choose validation before you board.
        Today&rsquo;s CharlieCards don&rsquo;t work on the new Charlie
        readers, which are for contactless cards and phones.
      </p>
      <p>
        Since September 1, 2026 the MBTA has been trying out a new transfer
        rule. Within two hours of your first tap you can change between the
        subway and buses as often as you like and pay only the highest fare,
        so a bus and subway trip costs no more than $2.40. Use the same card
        the whole way. Cash doesn&rsquo;t get transfers. The rule covers the
        ferry too if you pay contactless, since CharlieCards don&rsquo;t work
        on the boats. If your CharlieCard hasn&rsquo;t been loaded in the last
        year, add some money to it first so the transfer works.
      </p>

      <h2 id="reduced-fares">Reduced fares on a&nbsp;CharlieCard</h2>
      <DataTable columns={["Reduced fare", "Price"]} rows={reducedFares} />
      <ul>
        <li>
          <strong>Riders 65 and older</strong> get a Senior CharlieCard.
          Apply online or at the Service Center with a photo ID. Have it
          mailed or pick it up at the Service Center, about 7 to 10 business
          days after approval. It lasts eight years.
        </li>
        <li>
          <strong>Massachusetts residents 75 and older who don&rsquo;t
          drive</strong> and have an RMV-issued Mass ID can ride free in the
          Car-Free Seniors pilot, which started in October 2026.
        </li>
        <li>
          <strong>People with disabilities and Medicare cardholders</strong>{" "}
          get a Transportation Access Pass. Apply online, or in person for a
          same day decision.
        </li>
        <li>
          <strong>Massachusetts residents 18 to 64</strong> on SNAP, some
          MassHealth plans and some other programs qualify for income-eligible
          reduced fares, renewed every year.
        </li>
        <li>
          <strong>Students at middle and high schools</strong> in the Student
          Pass Program get a student CharlieCard through their school.
        </li>
        <li>
          <strong>Blind riders</strong> with a Blind Access CharlieCard ride
          most MBTA services free.
        </li>
      </ul>
      <p>
        Children 11 and under ride free, and so do active duty military
        members. A senior, TAP, income-eligible, Blind Access or Car-Free
        Seniors reduced fare can be linked to one bank card or phone, so you
        can tap that instead. Student cards can&rsquo;t be linked.
      </p>

      <h2 id="lost-card">Lost cards and expiry&nbsp;dates</h2>
      <p>
        Register your CharlieCard in a MyCharlie account. If a registered card
        is lost or stolen, call 888-844-0355 and the MBTA can replace it with
        its balance. An unregistered card can&rsquo;t be replaced if
        it&rsquo;s lost or stolen, only if it&rsquo;s damaged.
      </p>
      <p>
        CharlieCards do expire. On most cards the date is in the lower right
        corner, across from the serial number, and a fare machine can tell you
        if yours has no date. Swap an expired card at the Charlie Service
        Center.
      </p>
      <p>
        The MBTA is testing a new Charlie Card that works on the ferry and can
        be reloaded online, but it isn&rsquo;t available to everyone yet. Our
        guide to{" "}
        <Link href="/boston-t-subway-lines">the Boston T subway lines</Link>{" "}
        and our{" "}
        <Link href="/mbta-bus-guide">guide to MBTA buses</Link> cover riding
        once you have a card.
      </p>

      <h2 id="sources">Sources</h2>
      <ul>
        <li>
          <a
            href="https://www.mbta.com/fares/charliecard"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, CharlieCard
          </a>{" "}
          (where it works, where to get one, CharlieTickets, lost and expired
          cards)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charlie-service-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Charlie Service Center
          </a>{" "}
          (address, hours and services)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charlie/tap-ride"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Tap to Ride
          </a>{" "}
          (contactless cards, phones and watches, and older CharlieCards)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/subway-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Subway Fares
          </a>{" "}
          (fares, passes and when passes start)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/bus-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Bus Fares
          </a>{" "}
          (bus fares, the Local Bus Pass and adding cash on the bus)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/transfers"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Transfers
          </a>{" "}
          (the two hour transfer pilot)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Reduced Fares
          </a>{" "}
          (reduced fare prices, programs and free rides for children and the
          military)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charliecard-and-charlieticket-online-services"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, CharlieCard and CharlieTicket Online Services
          </a>{" "}
          (MyCharlie, registering a card and checking your balance)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/recent-and-upcoming-fare-projects"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Recent and Upcoming Fare Projects
          </a>{" "}
          (the new Charlie Card in testing)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charlie/the-new-charlie-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, The New Charlie Card
          </a>{" "}
          (where the new card works, and original CharlieCards from fare
          machines at no extra cost)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charlie/charlie-fare-vending-machines"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Charlie Fare Vending Machines
          </a>{" "}
          (the new machines in testing)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/charlie/tap-ride-reduced-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Tap to Ride With Reduced Fares
          </a>{" "}
          (which reduced fares link to a bank card or phone)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced/senior-charliecard"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Senior CharlieCard
          </a>{" "}
          (applying, delivery and how long it lasts)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced/transportation-access-pass"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Transportation Access Pass
          </a>{" "}
          (who qualifies and same day decisions)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced/income-eligible"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Income-Eligible Reduced Fares
          </a>{" "}
          (who qualifies and renewing)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced/blind-access-charliecard"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Blind Access CharlieCard
          </a>{" "}
          (free rides on most services)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/reduced/student-charliecards"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Student CharlieCards
          </a>{" "}
          (the Student Pass Program)
        </li>
        <li>
          <a
            href="https://www.mbta.com/news/2023-11-07/mbta-launch-improved-web-interface-mycharlie-users"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, new MyCharlie site, November 7, 2023
          </a>{" "}
          (no more adding money online)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/2026-fall-fare-pilots"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, 2026 Fall Fare Pilots
          </a>{" "}
          (Car-Free Seniors)
        </li>
        <li>
          <a
            href="https://www.mbta.com/fares/commuter-rail-fares"
            target="_blank"
            rel="noopener noreferrer"
          >
            MBTA, Commuter Rail Fares
          </a>{" "}
          (CharlieCards on the Fairmount Line and with monthly passes)
        </li>
      </ul>
    </>
  );
}
