import tourStirling from "@/assets/tour-stirling.jpg";

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogTourCta {
  heading: string;
  blurb: string;
  priceNote: string;
  pagePath: string;
  pageLabel: string;
  bokunExperienceId?: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-12-16"
  author: string;
  excerpt: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
  tourCta?: BlogTourCta;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "st-andrews-from-edinburgh-day-trip",
    title: "St Andrews from Edinburgh: A Day Trip to the Home of Golf",
    date: "2026-12-18",
    author: "Eddie's Travel Scotland",
    excerpt:
      "The Home of Golf, a ruined cathedral, Scotland's oldest university and a dram at a Fife distillery — St Andrews packs a remarkable amount into one small town. Here is how to make a day of it from Edinburgh.",
    metaDescription:
      "St Andrews day trip guide from Edinburgh: walking the Old Course and Swilcan Bridge, the Cathedral and Castle, free time in the old town, and a Kingsbarns, Lindores Abbey or Eden Mill distillery visit on a private tour.",
    heroImage: "/images/st-andrews-pilgrimage.webp",
    heroAlt: "St Andrews in Fife, the Home of Golf, visited on the St Andrews day tour from Edinburgh",
    sections: [
      {
        paragraphs: [
          "Ninety minutes or so north-east of Edinburgh, across the Firth of Forth in the Kingdom of Fife, sits a small town with an outsized place in the world's imagination. St Andrews is known everywhere as the Home of Golf — but golf is only part of its story. This was once one of Scotland's great religious centres, home to its largest cathedral, and it remains the home of Scotland's oldest university, founded in 1413.",
          "What makes St Andrews such a satisfying day trip is how much is packed into a few walkable streets. The famous links, the cathedral ruins, the castle, the university quads and the harbour all sit within an easy stroll of each other, with the long sweep of the West Sands beach beyond. Nothing needs to be rushed, and there is plenty left over for coffee, bookshops and ice cream.",
          "This guide covers the highlights — the Old Course, the cathedral and castle, free time in the old town — plus the Fife distillery visit that rounds off our day tour, and the practical side of getting there from Edinburgh.",
        ],
      },
      {
        heading: "The Home of Golf: Walking the Old Course",
        paragraphs: [
          "Golf has been played on the links at St Andrews since the 1400s, and the Old Course is among the oldest and most revered courses in the world. The Open Championship has been staged here more often than at any other venue, and the Royal and Ancient Golf Club — founded in 1754 — has its clubhouse behind the first tee. For golfers, this modest stretch of public linksland is close to sacred ground.",
          "Our visit is on foot. We walk out along the opening and closing holes to the Swilcan Bridge, the small stone bridge over the Swilcan Burn on the 18th fairway, where generations of Open champions have paused for photographs on their way up the last hole. It is the classic St Andrews picture, and standing on the bridge, with the clubhouse behind you and the town beyond, you get the whole story of the place in a single view.",
          "A word on what this visit is — and is not. It is a sightseeing walk, not a round of golf: we do not arrange tee times or green fees, and none are needed to enjoy the Old Course from the paths and the bridge. And if your day falls on a Sunday, you may find the course at rest — on most Sundays no golf is played, and the fairways open to walkers, prams and dogs like a public park.",
        ],
      },
      {
        heading: "Cathedral, Castle and Scotland's Oldest University",
        paragraphs: [
          "Long before golf made it famous, St Andrews was a place of pilgrimage. Its cathedral, consecrated in 1318 in the presence of Robert the Bruce, was the largest church in Scotland, and its ruins still dominate the east end of town — two great gable ends and a long, grassy nave open to the sky. Beside it stands the much older St Rule's Tower, built in the 1100s; visitors can climb its spiral stair for views over the town, the harbour and the coast.",
          "A short walk along the shore brings you to St Andrews Castle, the fortified palace of the town's bishops and archbishops. It saw sieges, plots and the murder of a cardinal, and its most unusual survivals are the siege mine and countermine tunnels dug beneath it in the 1540s. On our tour we take the castle in from the outside, and that is honestly the best way to see it. It is a small castle, and inside it is largely ruins, so its story reads best from the shore path — the walls, the courtyard and the dramatic clifftop setting are all in front of you. There is no need to spend money going in when everything there is to see can be seen clearly from outside.",
          "The third strand of the town is its university, founded in 1413 — the oldest in Scotland and third oldest in the English-speaking world. Its quads and chapels thread through the town centre, and its students, some in the traditional red gowns, are part of the street life. Your free time in town is for exactly this: wandering the three historic streets — North, South and Market — finding lunch, and perhaps walking out to the West Sands, the two-mile beach made famous by the opening sequence of Chariots of Fire.",
        ],
      },
      {
        heading: "One More Stop: A Fife Distillery",
        paragraphs: [
          "After your free time in St Andrews, the day finishes with a visit to one Fife distillery — Kingsbarns, Lindores Abbey or Eden Mill — chosen subject to availability and your preference. Distillery admission and tasting are not included in the tour price and are paid by guests directly: approximately £23–£27 per person at Kingsbarns, £25 at Lindores Abbey and £26 at Eden Mill, with prices subject to change.",
          "Each has its own character. Kingsbarns is a single malt distillery in a converted farm steading a few miles south of St Andrews, near the village of the same name. Eden Mill, at Guardbridge just outside the town, is St Andrews' own distillery, known for both whisky and gin. Lindores Abbey, over at Newburgh on the River Tay, has the deepest roots of all: in 1494 the Exchequer Rolls recorded 'eight bolls of malt to Friar John Cor, to make aqua vitae' for King James IV — the earliest written record of whisky distillation in Scotland — and the modern distillery stands beside the abbey ruins.",
          "Which one suits you depends on the day and your taste, and we will help you choose when you book. The distillery booking time also sets the shape of the afternoon, which is why the tour runs up to ten hours rather than to a fixed clock.",
        ],
      },
      {
        heading: "Visiting St Andrews from Edinburgh",
        paragraphs: [
          "St Andrews has no railway station of its own — trains from Edinburgh run to Leuchars, about ten minutes away, where you change to a bus or taxi for the last stretch. It works, but between connections and the walk from the bus station, the journey eats into the day at both ends, and the distilleries sit out in the Fife countryside, beyond easy reach of the bus routes.",
          "A private tour keeps it simple. We collect you from your Edinburgh hotel at 08:30 and cover the whole day — the Old Course, the cathedral and castle, free time in town and one distillery — in a Mercedes V-Class for up to six guests, for up to ten hours depending on the distillery booking time. Eddie plans every tour personally and drives most of them himself — he has lived in Scotland since 2000 — and when he cannot be there, a hand-picked driver-guide takes the wheel. The St Andrews day tour is £695 per group when you book direct; the same tour is £950 on the booking platforms.",
        ],
      },
    ],
    faq: [
      {
        question: "Can we play golf on the Old Course?",
        answer:
          "No — this tour visits the Old Course as a sightseeing walk: the fairways, the 18th hole and the Swilcan Bridge. We do not arrange tee times or green fees. You do not need to be a golfer to enjoy it.",
      },
      {
        question: "Is distillery admission included in the tour?",
        answer:
          "No. The tour includes one distillery visit — Kingsbarns, Lindores Abbey or Eden Mill, subject to availability and your preference — but admission and tasting are paid by guests directly, at approximately £23–£27 per person at Kingsbarns, £25 at Lindores Abbey and £26 at Eden Mill (prices subject to change). St Andrews Castle is viewed from the outside only on this tour — it is small and largely ruined, and everything can be seen clearly from the shore path, so there is no entry fee to worry about.",
      },
      {
        question: "How long is the tour, and how many guests can come?",
        answer:
          "Up to 10 hours, with Edinburgh hotel pickup at 08:30. It is a private tour for a maximum of 6 guests, in a Mercedes V-Class. The price is £695 per group — not per person.",
      },
    ],
    tourCta: {
      heading: "See St Andrews on a Private Day Tour",
      blurb:
        "Our Private St Andrews & Whisky Day Tour links the Old Course and Swilcan Bridge with the cathedral ruins, the castle, free time in the old town and a visit to one Fife distillery — Kingsbarns, Lindores Abbey or Eden Mill.",
      priceNote: "£695 per group · up to 10 hours · private, maximum 6 guests · Edinburgh hotel pickup",
      pagePath: "/curated-tours#st-andrews-whisky-day-tour",
      pageLabel: "View the St Andrews Day Tour",
      bokunExperienceId: 1235296,
    },
  },
  {
    slug: "rosslyn-chapel-da-vinci-code-guide",
    title: "Rosslyn Chapel and The Da Vinci Code: A Visitor's Guide",
    date: "2026-12-16",
    author: "Eddie's Travel Scotland",
    excerpt:
      "A small chapel in a Midlothian village, covered inside and out with extraordinary carvings — and made world-famous by The Da Vinci Code. Here is what to look for, and how to plan your visit from Edinburgh.",
    metaDescription:
      "Rosslyn Chapel visitor guide: the Da Vinci Code connection, the Apprentice Pillar and Green Men, timed entry booking, Sunday closure, and how to visit from Edinburgh on a private day tour.",
    heroImage: tourStirling,
    heroAlt: "Stirling Castle, one of the stops on the Rosslyn Chapel day tour from Edinburgh",
    sections: [
      {
        paragraphs: [
          "Seven miles south of Edinburgh, in the village of Roslin, stands a chapel so richly carved that people travel across the Atlantic just to spend ninety minutes inside it. Rosslyn Chapel was founded in 1446 by William Sinclair, 1st Earl of Caithness, as the Collegiate Church of St Matthew — a place of prayer for his family, the Sinclairs, whose story is woven into almost every stone.",
          "What sets Rosslyn apart is the carving. Nearly every surface — pillars, arches, ceilings, window surrounds — is covered in stonework of astonishing detail: foliage, figures, symbols and scenes, much of it still argued over by historians today. Then, in 2003, Dan Brown placed the chapel at the climax of The Da Vinci Code, and the 2006 film with Tom Hanks brought the story to an even wider audience. Visitor numbers multiplied almost overnight, and they have stayed high ever since. The chapel the Sinclairs built for a small corner of Midlothian now belongs, in a sense, to the whole world.",
          "This guide covers what to look for once you are inside, the practical details that decide whether a visit goes smoothly, and how to turn the trip into a full day of Scottish history.",
        ],
      },
      {
        heading: "What to Look For Inside",
        paragraphs: [
          "Start with the Apprentice Pillar, the most famous carving in the chapel. Its spiralling vines twist from base to capital, and the story attached to it is pure legend — told here as the guides tell it, not as history. The master mason, so the tale goes, travelled to Rome for the design and left his apprentice behind. In his absence, the apprentice dreamed the finished pillar and carved it himself. The master returned, saw work finer than his own, and in a jealous rage struck the young man dead. However much truth sits behind it, the pillar itself is real, and it is magnificent.",
          "Look up and around for the Green Men — carved faces peering out of leaves and vines. More than a hundred of them are hidden throughout the chapel, each one different, and spotting them becomes a quiet game as you walk round. Nearby, seek out the angel playing the bagpipes, one of a set of musical angels, and the carved cubes that project from the arches above them. Those cubes carry patterns that some believe encode a melody — a theory that inspired a piece of music known as the Rosslyn Motet. Whether or not the stones truly hold a tune, standing beneath them is one of the chapel's great pleasures.",
          "Keep an eye, too, on the carved plants. A few have been said to resemble sweetcorn and aloe — plants of the Americas — which has fed theories about Sinclair voyages across the Atlantic before Columbus. Historians treat those claims as speculation, but they are part of the fun of the place, and part of why Rosslyn rewards a slow visit rather than a quick look through the door.",
        ],
      },
      {
        heading: "Planning Your Visit: Timed Entry Matters",
        paragraphs: [
          "Rosslyn Chapel is small, and entry is controlled to protect it. Visits run on timed entry slots, and tickets should be booked online in advance — in the busy months, popular slots fill up, and turning up without a booking can mean a long wait or a wasted journey. The last entry slot of the day runs from 15:30 to 17:00, and the chapel is closed on Sundays, so a Sunday visit simply is not possible. Allow around ninety minutes inside: long enough to take in the carvings properly, hear the story of the place, and enjoy the grounds.",
          "That timed slot shapes any day built around the chapel. On our Rosslyn day tour, the whole day is timed around your entry slot — the other stops are arranged to fit it, and we will advise you which slot to book before you buy your tickets. Chapel admission is booked by guests directly with the chapel; it is not included in the tour price, and booking the slot we suggest keeps the day running in the right order.",
          "If you are joining our Rosslyn day tour, we recommend booking two timed entries in advance: Stirling Castle for the 12:00–12:30 slot, and Rosslyn Chapel for around 15:30–16:00, within the chapel's last entry slot of the day (15:30–17:00). Admission to both places is paid by guests and is not included in the tour price, and booking these slots in advance helps the day run to time.",
        ],
      },
      {
        heading: "Make a Day of It: Dunfermline and Stirling",
        paragraphs: [
          "Rosslyn pairs naturally with two other giants of Scottish history, and our day tour links all three. Across the Firth of Forth lies Dunfermline, Scotland's ancient capital, where Dunfermline Abbey holds the tomb of Robert the Bruce. The Bruce's body was buried here in 1329 — his heart famously rests at Melrose Abbey — and the abbey tower still carries his name in great carved letters around its top: KING ROBERT THE BRUCE. Standing at his tomb, in the quiet of the abbey nave, is a very different experience from the bustle of the chapel, and the two places balance each other well.",
          "On the road back towards Edinburgh, the tour stops for photographs beneath Stirling Castle, perched on its volcanic rock, with the National Wallace Monument rising from the Abbey Craig beyond. You will not go inside the castle on this stop — it is a chance to take in two of Scotland's most recognisable landmarks in a single view, and to hear the stories of Stirling Bridge and Bannockburn that go with them.",
        ],
      },
      {
        heading: "Visiting Rosslyn Chapel from Edinburgh",
        paragraphs: [
          "The chapel is close to Edinburgh on the map, but reaching it without a car takes some doing. Roslin has no railway station, buses from the city are not frequent, and a missed connection sits badly with a timed entry slot you have already paid for. Add the onward journey to Dunfermline and Stirling, and a day that looks simple becomes a chain of timetables.",
          "A private tour removes the chain. We collect you from your Edinburgh hotel, time the day around your chapel slot, and cover Dunfermline and Stirling in between, in a Mercedes V-Class for up to six guests. Eddie plans every tour personally and drives most of them himself — he has lived in Scotland since 2000 — and when he cannot be there, a hand-picked driver-guide takes the wheel. The Rosslyn day tour is £695 per group, for up to ten hours.",
        ],
      },
    ],
    faq: [
      {
        question: "Is chapel admission included in the tour?",
        answer:
          "No. Rosslyn Chapel admission is booked by guests directly with the chapel, for a timed entry slot, and we will advise you which slot to book so the day runs in the right order. Book online in advance — and remember the chapel is closed on Sundays.",
      },
      {
        question: "How long is the tour?",
        answer:
          "Up to 10 hours, with Edinburgh hotel pickup. The day is timed around your chapel entry slot, and includes Dunfermline Abbey and a photo stop beneath Stirling Castle and the Wallace Monument.",
      },
      {
        question: "How many guests can come?",
        answer:
          "It is a private tour for a maximum of 6 guests, in a Mercedes V-Class. The price is £695 per group — not per person.",
      },
    ],
    tourCta: {
      heading: "See Rosslyn Chapel on a Private Day Tour",
      blurb:
        "Our Rosslyn Chapel, Stirling Castle & Dunfermline Abbey day tour links the chapel with the tomb of Robert the Bruce and a photo stop beneath Stirling Castle — with the day timed around your chapel entry slot.",
      priceNote: "£695 per group · up to 10 hours · private, maximum 6 guests · Edinburgh hotel pickup",
      pagePath: "/curated-tours#dunfermline-stirling-rosslyn",
      pageLabel: "View the Rosslyn Day Tour",
      bokunExperienceId: 825987,
    },
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);
