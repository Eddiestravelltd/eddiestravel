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
