import tourLochness from "@/assets/tour-lochness.jpg";
import tourSkye from "@/assets/tour-skye.webp";
import tourStirling from "@/assets/tour-stirling.jpg";
import tourOrkney from "@/assets/tour-orkney.webp";
import tourIslay from "@/assets/tour-islay.webp";
import tourLewis from "@/assets/tour-lewis.jpg";
import tourGlenfinnan from "@/assets/hero-scotland.jpg";
import tourGlencoeSisters from "@/assets/tour-glencoe.webp";
import tourLuss from "@/assets/tour-lochness.jpg";
import tourEdinburgh from "@/assets/shore-excursions-hero.jpg";
import tourGlencoeJpg from "@/assets/tour-glencoe.jpg";

export interface Tour {
  slug: string;
  title: string;
  duration: string;
  price: string;
  // Approximate USD equivalent at GBP 1 = USD 1.30 (Dec 2026). Tours are charged in GBP.
  usdApprox: string;
  directSaving: string;
  vehicle: string;
  image: string;
  shortDescription: string;
  highlights: string[];
  type: "day" | "multi";
  requiresFerry?: boolean;
  nights?: number;
}

export const tours: Tour[] = [
  {
    slug: "dunfermline-stirling-rosslyn",
    title: "Rosslyn Chapel, Stirling Castle & Dunfermline Abbey",
    duration: "1 Day (10 hours)",
    price: "£695",
    usdApprox: "904",
    directSaving: "Book direct and save £255 — booking platforms charge £950 for this same tour.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourStirling,
    shortDescription:
      "A living history lesson from medieval abbeys to Renaissance palaces. Visit the Forth Railway Bridge, Kingdom of Fife, Dunfermline Abbey & Palace, Stirling Castle, Bannockburn Battlefield and the enigmatic Rosslyn Chapel.",
    highlights: [
      "Forth Railway Bridge",
      "Dunfermline Abbey & Palace",
      "Stirling Castle",
      "Bannockburn Battlefield",
      "Rosslyn Chapel",
    ],
    type: "day",
  },
  {
    slug: "st-andrews-whisky-day-tour",
    title: "Private St Andrews & Whisky Day Tour from Edinburgh",
    duration: "1 Day (up to 10 hours)",
    price: "£695",
    usdApprox: "904",
    directSaving: "Book direct and save £255 — booking platforms charge £950 for this same tour.",
    vehicle: "6-seater Mercedes V-Class",
    image: "/images/st-andrews-pilgrimage.webp",
    shortDescription:
      "Edinburgh hotel pickup at 08:30 for St Andrews, the home of golf. Walk the Old Course and Swilcan Bridge, see the Cathedral ruins and St Andrews Castle from outside (entry optional, paid by guests: approx. £10 online / £11 in person per adult), enjoy free time in town, then a whisky distillery visit at one of Kingsbarns Distillery, Lindores Abbey Distillery or Eden Mill Distillery, subject to availability and guest preference. Admission and tasting are not included and are paid by guests directly (approx. per person: Kingsbarns £23–£27, Lindores Abbey £25, Eden Mill £26; prices subject to change). Duration is up to 10 hours depending on the distillery booking time. Private tour for up to 6 guests.",
    highlights: [
      "Old Course & Swilcan Bridge",
      "St Andrews Cathedral ruins",
      "St Andrews Castle exterior (entry optional, self-pay)",
      "Free time in St Andrews town",
      "One distillery: Kingsbarns, Lindores Abbey or Eden Mill (entry/tasting not included)",
    ],
    type: "day",
  },
  {
    slug: "edinburgh-cruise-shore-excursion",
    title: "Edinburgh Cruise Shore Excursion",
    duration: "1 Day",
    price: "£695",
    usdApprox: "904",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourEdinburgh,
    shortDescription:
      "A private day shore excursion from South Queensferry or Newhaven cruise terminal. See Edinburgh Old Town and the Royal Mile, with the option of Rosslyn Chapel, and return to your ship in good time — back-to-ship timing is built into the day.",
    highlights: [
      "Pickup at South Queensferry or Newhaven pier",
      "Edinburgh Old Town & Royal Mile",
      "Rosslyn Chapel option",
      "Back to your ship in good time",
    ],
    type: "day",
  },
  {
    slug: "private-glencoe-day-tour",
    title: "Private Glencoe Day Tour from Edinburgh",
    duration: "1 Day (9 hours 30 min)",
    price: "£695",
    usdApprox: "904",
    directSaving: "Book direct and save £255 — booking platforms charge £950 for this same tour.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourGlencoeSisters,
    shortDescription:
      "Edinburgh hotel pickup at 09:00 for Loch Lomond and Luss, Tyndrum and Rannoch Moor, then time in Glencoe beneath the Three Sisters. Return via Kilmahog and Callander, driving past Stirling Castle on the way back to Edinburgh.",
    highlights: [
      "Loch Lomond & Luss",
      "Tyndrum & Rannoch Moor",
      "Glencoe & the Three Sisters",
      "Callander comfort stop",
      "Stirling Castle drive-past",
    ],
    type: "day",
  },
  {
    slug: "glenfinnan-viaduct-highland-cows",
    title: "Private Glenfinnan Viaduct & Highland Cows Day Tour from Edinburgh",
    duration: "1 Day (12 hours)",
    price: "£890",
    usdApprox: "1,157",
    directSaving: "Book direct and save £330 — booking platforms charge £1,220 for this same tour.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourGlenfinnan,
    shortDescription:
      "Edinburgh hotel pickup at 08:00 via Glencoe and Fort William to the Glenfinnan Viaduct and Loch Shiel, returning by the Laggan Road with Pitlochry as the last comfort stop. The Jacobite steam train runs April-October only and seeing it cross is not guaranteed; Highland cows are subject to season and weather and are not guaranteed in winter.",
    highlights: [
      "Glencoe & Fort William",
      "Glenfinnan Viaduct & Loch Shiel",
      "Highland cows (seasonal, not guaranteed in winter)",
      "Laggan Road return via Spean Bridge",
      "Pitlochry comfort stop",
    ],
    type: "day",
  },
  {
    slug: "loch-lomond-stirling-kelpies",
    title: "Loch Lomond, Stirling Castle & The Kelpies",
    duration: "1 Day (10 hours)",
    price: "£695",
    usdApprox: "904",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourLuss,
    shortDescription:
      "From the bonnie banks of Loch Lomond to the towering Kelpies sculptures, this tour pairs Scotland's finest natural beauty with its boldest public art and most storied castle.",
    highlights: [
      "Luss village on Loch Lomond",
      "Balmaha woodland walk",
      "Stirling Castle",
      "The Kelpies (30 m horse-head sculptures)",
    ],
    type: "day",
  },
  {
    slug: "private-loch-ness-highlands",
    title: "Private Loch Ness & Highlands",
    duration: "1 Day (12 hours 15 min)",
    price: "£890",
    usdApprox: "1,157",
    directSaving: "Book direct and save £330 — booking platforms charge £1,220 for this same tour.",
    vehicle: "6-seater Mercedes V-Class",
    image: tourGlencoeJpg,
    shortDescription:
      "Explore the Scottish Highlands in a private vehicle on this full-day experience. Enjoy the most beautiful Highland scenery, hear the history of the Glencoe massacre, discover the mystery of Loch Ness monster \"Nessie\", the Kelpies and the Unicorn. Travel the stunning west Highlands route A82 and customise the itinerary to suit yourself.",
    highlights: [
      "Stirling",
      "Scottish Highlands & Glencoe",
      "Fort William",
      "Drumnadrochit & Loch Ness",
      "Pitlochry",
    ],
    type: "day",
  },
  {
    slug: "isle-of-skye",
    title: "Isle of Skye",
    duration: "3 Days / 2 Nights",
    price: "£2,550",
    usdApprox: "3,315",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    nights: 2,
    image: tourSkye,
    shortDescription:
      "Three days exploring Skye's otherworldly landscapes — Trotternish Peninsula, Kilt Rock, Old Man of Storr and the Quiraing — with journeys through Glencoe, over the Skye Bridge and back via Eilean Donan Castle.",
    highlights: [
      "Glencoe & Fort William",
      "Skye Bridge crossing",
      "Kilt Rock & Old Man of Storr",
      "Quiraing & Sligachan Bridge",
      "Eilean Donan Castle",
      "Fort Augustus & Pitlochry",
    ],
    type: "multi",
  },
  {
    slug: "islay-tour",
    title: "Islay Whisky & Landscapes",
    duration: "4 Days / 3 Nights",
    price: "£3,400",
    usdApprox: "4,420",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    nights: 3,
    requiresFerry: true,
    image: tourIslay,
    shortDescription:
      "Combine dramatic Highland scenery with the smoky whisky culture of Islay. Visit Lagavulin, Ardbeg and Laphroaig distilleries, explore Kilmartin Glen's Neolithic sites and enjoy coastal walks around Bowmore.",
    highlights: [
      "Oban distillery tour & tasting",
      "Kilmartin Glen Neolithic sites",
      "Scenic ferry to Islay",
      "Lagavulin, Ardbeg & Laphroaig",
      "Coastal walks & Bowmore evenings",
      "Return via Inveraray & Loch Lomond",
    ],
    type: "multi",
  },
  {
    slug: "orkney-exquisite",
    title: "Orkney Exquisite",
    duration: "5 Days / 4 Nights",
    price: "£4,250",
    usdApprox: "5,525",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    nights: 4,
    requiresFerry: true,
    image: tourOrkney,
    shortDescription:
      "An epic journey from the Highlands to the ancient Orkney Isles. Explore Skara Brae, the Ring o' Brodgar, Italian Chapel and Churchill Barriers, then return past Dunrobin Castle and through the Cairngorms.",
    highlights: [
      "Glencoe, Fort William & Loch Ness",
      "Ferry to Orkney Isles",
      "Skara Brae & Ring o' Brodgar",
      "Italian Chapel & Churchill Barriers",
      "John O' Groats & Dunrobin Castle",
      "Culloden Battlefield & Cairngorms",
    ],
    type: "multi",
  },
  {
    slug: "lewis-harris",
    title: "Lewis & Harris",
    duration: "5 Days / 4 Nights",
    price: "£4,250",
    usdApprox: "5,525",
    directSaving: "Book direct for our best price — no platform fees, ever.",
    vehicle: "6-seater Mercedes V-Class",
    nights: 4,
    requiresFerry: true,
    image: tourLewis,
    shortDescription:
      "Venture to the Outer Hebrides — the Callanish Standing Stones, Luskentyre Beach and Arnol Blackhouse — with Highland stops at Glencoe, a Loch Ness cruise, Culloden and whisky tasting in the Cairngorms.",
    highlights: [
      "Glencoe & Loch Ness cruise",
      "Scenic ferry to the Outer Hebrides",
      "Ullapool & Stornoway",
      "Callanish Standing Stones",
      "Luskentyre Beach",
      "Arnol Blackhouse",
      "Culloden & Cairngorms whisky tasting",
    ],
    type: "multi",
  },
];
