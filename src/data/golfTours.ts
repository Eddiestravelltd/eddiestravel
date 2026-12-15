export interface GolfTransferService {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
}

export const golfTransferServices: GolfTransferService[] = [
  {
    slug: "vip-airport-golf-transfer",
    title: "VIP Airport & Golf Transfer Service",
    tagline: "Luxury Transport for Golfers",
    description:
      "Travel in comfort between airports, hotels and golf courses across Scotland with our dedicated transfer service. Designed with golfers in mind, our spacious vehicles provide secure transport for clubs and luggage throughout your journey.",
    features: [
      "Airport arrivals and departures",
      "Hotel-to-course transfers",
      "Multi-course golf itineraries",
      "Executive Mercedes vehicles",
      "Professional local drivers",
      "Meet-and-greet service available",
    ],
    image: "/images/eddie-vclass.jpg",
  },
  {
    slug: "open-championship-transport",
    title: "The Open Championship Transport Package",
    tagline: "Stress-Free Travel During Golf's Greatest Championship",
    description:
      "Leave the parking, traffic, and travel arrangements to us with our dedicated Open Championship transport service. Whether you're attending for a day or the entire tournament, we'll make sure your journey is comfortable and hassle-free.",
    features: [
      "Hotel-to-course transport",
      "Airport transfers",
      "Flexible collection times",
      "Executive vehicles",
      "Group transport options",
      "Professional local drivers familiar with championship venues",
    ],
    image: "/images/open-championship.webp",
  },
];