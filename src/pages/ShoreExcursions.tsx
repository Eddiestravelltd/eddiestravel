import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { Anchor, MapPin, Car, Droplets, UserCheck, CheckCircle } from "lucide-react";
import shoreHero from "@/assets/shore-excursions-hero.jpg";

const ports = [
  {
    name: "Edinburgh",
    desc: "Explore the historic Royal Mile, Edinburgh Castle, Arthur's Seat, or venture out to the Scottish Highlands and beyond.",
  },
  {
    name: "Rosyth",
    desc: "Just across the Forth from Edinburgh — perfectly placed for St Andrews, Falkland, the East Neuk of Fife and Stirling Castle.",
  },
  {
    name: "Glasgow",
    desc: "Discover Loch Lomond, the Trossachs, Stirling Castle, or head north into the spectacular Highlands.",
  },
  {
    name: "Dundee",
    desc: "Visit the stunning East Coast, St Andrews, Glamis Castle, or journey into the heart of Perthshire.",
  },
];

const popularDestinations = [
  "St Andrews",
  "Edinburgh and the Royal Mile",
  "Falkland and the East Neuk of Fife",
  "Stirling Castle",
  "Highland scenic tours",
  "Custom private excursions available",
];

const inclusions = [
  { icon: MapPin, label: "Port Pick-up & Drop-off" },
  { icon: Car, label: "Premium Mercedes Minivan" },
  { icon: Droplets, label: "Bottled Scottish Water" },
  { icon: UserCheck, label: "Professional Driver-Guide" },
];

const ShoreExcursions = () => {
  return (
    <Layout>
      <SEO
        title="Edinburgh Cruise Shore Excursion | Private Day Trip from South Queensferry & Newhaven"
        description="Private Edinburgh shore excursion for cruise passengers, £695 per group (up to 6 guests) in a Mercedes V-Class. Pickup at South Queensferry or Newhaven, Edinburgh Old Town and Royal Mile with Rosslyn Chapel option, back to your ship in good time."
        canonical="https://www.eddiestravel.co.uk/shore-excursions"
      />

      {/* Hero */}
      <section className="relative aspect-[31/53] sm:aspect-auto sm:py-28 sm:min-h-[340px] py-20 min-h-[280px] flex items-center">
        <img
          src={shoreHero}
          alt="Colourful Scottish waterfront harbour town"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container-narrow mx-auto text-center relative z-10">
          <p className="text-white/80 font-body text-sm uppercase tracking-[0.3em] mb-4">
            Private Tours from Your Cruise Port
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            <span className="text-primary">Shore</span> Excursions
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Step off the ship and into the real Scotland — private tours from Edinburgh, Glasgow and Dundee.
          </p>
          <p className="text-white font-semibold text-base sm:text-lg mt-5">
            £695 per group from South Queensferry, Newhaven & Rosyth · £865 from Dundee · up to 6 guests · Mercedes V-Class · back-to-ship timing built in
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold mb-6">
            Make the Most of Your <span className="text-primary">Port Day</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If your cruise ship is docking in Edinburgh, Glasgow or Dundee, let us show you the best of Scotland. We'll collect you right at the port and have you back in plenty of time for departure — no stress, no rushing, just an unforgettable day exploring.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Every shore excursion is tailored to your interests and schedule. Whether you want to explore castles, taste whisky, or take in breathtaking Highland scenery, we'll craft the perfect itinerary for your time ashore.
          </p>
        </div>
      </section>

      {/* Ports */}
      <section className="section-padding bg-section-alt">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl font-bold mb-4">
              Our <span className="text-primary">Port</span> Locations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer shore excursions from three of Scotland's most popular cruise ports.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {ports.map((port) => (
              <div
                key={port.name}
                className="text-center p-8 bg-card rounded-lg border border-border"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <Anchor size={26} />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {port.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {port.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold mb-4">
              Popular <span className="text-primary">Excursion Destinations</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Exclusive Scottish experiences for cruise guests arriving into Edinburgh and Rosyth. Make the most of your time ashore with private excursions built around your schedule — explore Scotland's history, culture, golfing heritage and stunning landscapes.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {popularDestinations.map((d) => (
              <li
                key={d}
                className="flex items-start gap-3 bg-section-alt rounded-md p-4"
              >
                <CheckCircle size={18} className="text-primary mt-0.5 shrink-0" />
                <span className="text-sm">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Inclusions */}
      <section className="section-padding bg-primary">
        <div className="container-narrow mx-auto">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground text-center mb-10">
            Every Shore Excursion Includes
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {inclusions.map((item) => (
              <div key={item.label} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-foreground/10 text-primary-foreground mb-3">
                  <item.icon size={26} />
                </div>
                <p className="text-primary-foreground font-medium text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="section-padding">
        <div className="container-narrow mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Book Your <span className="text-primary">Shore Excursion</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            £695 per group for up to 6 guests from South Queensferry, Newhaven or Rosyth — one private vehicle, your party only. Dundee departures are £865, including two extra hours' driving. Departures from Greenock (Glasgow) are priced by route, as the return drive adds 3–4 hours — please enquire. Free cancellation up to 7 days before your port day. Tell us your ship and sailing time and we will build the day around it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              className="bokunButton inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors border-none cursor-pointer"
              id="bokun_edinburgh_cruise_shore_excursion"
              data-src="https://widgets.bokun.io/online-sales/8b956080-fe7f-4205-be74-066b84ab2ed2/experience/1384186?partialView=1"
              data-testid="widget-book-button"
            >
              Book This Tour
            </button>
            <Link
              to="/contact?tour=Edinburgh%20Cruise%20Shore%20Excursion"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md border border-border text-foreground font-medium text-sm hover:bg-muted transition-colors"
            >
              Or message Eddie first
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ShoreExcursions;
