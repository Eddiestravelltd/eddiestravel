import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";
import heroImage from "@/assets/hero-scotland.webp";
import parallaxImage from "@/assets/parallax-scotland.jpg";
import vclassVehicle from "@/assets/vclass-vehicle.webp";
import guestsGroup from "@/assets/guests-happy-group.png";
import guestsSelfie from "@/assets/guests-selfie.png";
import { MapPin, Shield, Heart, Star } from "lucide-react";

const testimonials = [
  {
    name: "Alexander R.",
    text: "Eddie brought Scotland to life with his incredible stories and knowledge. A truly unforgettable experience — we felt like family, not tourists.",
    rating: 5,
  },
  {
    name: "Elisa F.",
    text: "From the moment Eddie picked us up, we knew this would be special. The hidden gems he showed us were breathtaking. Five stars is not enough!",
    rating: 5,
  },
  {
    name: "James & Sarah T.",
    text: "We've done guided tours all over Europe, but Eddie's was the best. Small group, flexible timing, and that Mercedes van is incredibly comfortable.",
    rating: 5,
  },
];

const Index = () => {
  const featuredTours = tours.slice(0, 3);

  return (
    <Layout>
      <SEO
        title="Private Scotland Tours from Edinburgh | Eddie's Travel Scotland"
        description="Explore Scotland with Eddie's Travel. Private small-group tours through the Highlands, Isle of Skye, Loch Ness, Orkney and beyond. Personal guide, luxury Mercedes transport, door-to-door service from Edinburgh."
        canonical="https://www.eddiestravel.co.uk/"
      />
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Dramatic Scottish Highland landscape with misty mountains and serene loch"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.55)]" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto animate-fade-in-up">
          <p className="text-primary-foreground/80 font-body text-sm uppercase tracking-[0.3em] mb-4">
            Curated Tours & Bespoke Travelling Experiences
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Private Scotland Tours, <br />
            <span className="text-[#E4C18A]">Designed Around You</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg sm:text-xl mb-8 max-w-xl mx-auto font-light">
            Your own driver-guide. Your own itinerary. Your Scotland.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/curated-tours"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors"
            >
              Explore Tours
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md border border-primary-foreground/30 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-4">
            <img
              src={vclassVehicle}
              alt="Eddie's Mercedes V-Class in the Scottish Highlands"
              className="w-28 h-16 object-cover rounded-md border border-primary-foreground/30 hidden sm:block"
            />
            <p className="text-primary-foreground/90 text-sm sm:text-base font-medium">
              Your vehicle: Mercedes V-Class · Up to 6 Guests · Edinburgh Hotel Pick-Up
            </p>
          </div>
        </div>
      </section>

      {/* Book Direct Banner */}
      <div className="bg-primary text-primary-foreground text-center px-4 py-3">
        <p className="text-sm sm:text-base font-medium">
          Book Direct &amp; Save — no booking platform fees. Best price guaranteed when you book on this website.
        </p>
      </div>

      {/* Trust strip */}
      <section className="border-b border-border bg-background">
        <div className="container-narrow mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-8 text-center">
          {[
            { title: "Based in Scotland Since 2000", desc: "Deep local knowledge, not a script" },
            { title: "Luxury Mercedes V-Class", desc: "Up to 6 guests, Edinburgh hotel pick-up" },
            { title: "Private Tours Only", desc: "Never shared with strangers" },
            { title: "English & Mandarin Driver-Guide", desc: "You talk to Eddie directly" },
          ].map((item) => (
            <div key={item.title}>
              <p className="font-heading font-semibold">{item.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore Categories */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Explore Our <span className="text-primary">Private Experiences</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { img: tours.find((t) => t.slug === "private-glencoe-day-tour")?.image, alt: "Scottish Highlands glen and mountains", title: "Highlands & Islands", desc: "Dramatic landscapes, historic castles and Scotland's most spectacular islands on a private, tailor-made journey.", cta: "Explore Highlands Tours", link: "/curated-tours" },
              { img: tours.find((t) => t.slug === "islay-tour")?.image, alt: "Whisky distillery in Scotland", title: "Private Whisky Tours", desc: "Speyside, Islay and Scotland's legendary distilleries with an experienced whisky driver-guide.", cta: "Explore Whisky Experiences", link: "/curated-tours#islay-tour" },
              { img: tours.find((t) => t.slug === "st-andrews-whisky-day-tour")?.image, alt: "St Andrews Old Course and Swilcan Bridge", title: "Golf & Chauffeur", desc: "Premium golf transportation and airport transfers for golfers and championship events across Scotland.", cta: "Explore Golf Services", link: "/golf-tours" },
              { img: tours.find((t) => t.slug === "edinburgh-cruise-shore-excursion")?.image, alt: "Cruise ship under the Forth Bridge near Edinburgh", title: "Shore Excursions", desc: "Make the most of your time ashore with private tours from Edinburgh, South Queensferry and Rosyth.", cta: "Explore Shore Excursions", link: "/shore-excursions" },
            ].map((c) => (
              <Link key={c.title} to={c.link} className="group block">
                <div className="overflow-hidden rounded-lg">
                  <img src={c.img} alt={c.alt} className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <h3 className="font-heading text-xl font-semibold mt-3 group-hover:text-primary transition-colors">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{c.desc}</p>
                <p className="text-sm font-medium text-primary mt-2">{c.cta} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Eddie's */}
      <section className="section-padding bg-section-alt">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Why Travel with <span className="text-primary">Us</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every tour is a personal journey — not a production line. Here's what sets us apart from the rest.
          </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Local Expertise", desc: "Living in Scotland since 2000, we share stories and secrets you won't find in any guidebook." },
              { icon: Shield, title: "Small Groups", desc: "Maximum 6 guests per tour means personal attention, flexible stops and a relaxed pace." },
              { icon: Heart, title: "Bespoke Itineraries", desc: "From a single day to a fortnight, every itinerary is crafted around your interests and pace.", link: "/bespoke-tours" },
              { icon: Star, title: "Premium Comfort", desc: "Travel in a luxury Mercedes minivan with complimentary water and door-to-door pick-up." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <item.icon size={26} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">
                  {item.link ? <Link to={item.link} className="hover:text-primary transition-colors">{item.title}</Link> : item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Private Tours</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-picked itineraries that showcase the very best of Scotland — from ancient castles to untamed coastlines. Prices are per private vehicle, not per person, for up to 6 guests.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} />
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-border bg-section-alt p-8 text-center">
            <h3 className="font-heading text-2xl font-semibold mb-2">Bespoke Tours — Your Route, Your Pace</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Want something beyond our standard tours? Tell Eddie where you dream of going and he will design the journey around you. Bespoke tours are quoted individually.
            </p>
            <Link
              to="/bespoke-tours"
              className="inline-flex items-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors"
            >
              Request a Quote
            </Link>
          </div>
          <div className="text-center mt-10">
            <Link
              to="/curated-tours"
              className="inline-flex items-center px-8 py-3 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              View All Tours
            </Link>
          </div>
        </div>
      </section>

      {/* Travel in Style */}
      <section className="section-padding bg-section-alt">
        <div className="container-narrow mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img
            src={vclassVehicle}
            alt="Premium Mercedes V-Class used on Eddie's Travel tours"
            className="rounded-lg w-full object-cover aspect-[16/9]"
          />
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Travel in <span className="text-primary">Style</span>
            </h2>
             <p className="text-muted-foreground leading-relaxed mb-2">
               Every journey is made in a premium Mercedes V-Class or equivalent people carrier — spacious, comfortable and immaculately maintained. With a maximum of 6 passengers, complimentary bottled water and door-to-door pick-up, you'll travel Scotland the way it deserves to be explored.
             </p>
             <p className="text-sm text-muted-foreground mb-4">
               For larger groups, there is a possibility we could arrange a 16-seat minibus with a large luggage boot, subject to early booking, price to be confirmed.
             </p>
            <Link
              to="/curated-tours"
              className="inline-flex items-center px-6 py-2.5 rounded-md bg-accent text-accent-foreground font-medium text-sm hover:bg-gold-hover transition-colors"
            >
              Explore Our Tours →
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Eddie */}
      <section className="section-padding">
        <div className="container-narrow mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/eddie-vclass.jpg"
              alt="Eddie Ding beside his Mercedes V-Class on Calton Hill, Edinburgh"
              className="rounded-lg w-full object-cover aspect-[4/3] col-span-2"
              loading="lazy"
            />
            <img
              src="/images/eddie-whisky.jpg"
              alt="Eddie Ding nosing a dram of Scotch whisky"
              className="rounded-lg w-full object-cover aspect-[3/4]"
              loading="lazy"
            />
            <div className="flex items-center">
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                "You don't book a company. You book me — I plan your day personally, and drive most tours myself. When I can't, one of my hand-picked driver-guides will look after you just as well."
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Meet Eddie — <span className="text-primary">Your Personal Driver-Guide</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Based in Scotland since 2000 and guiding for 9 years, Eddie combines deep local knowledge, professional driving and a genuine passion for Scottish history, culture and whisky.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              He has hosted international travellers, whisky enthusiasts, VIP guests and business delegations — and still drives every tour himself, in his own Mercedes V-Class, for a maximum of 6 guests.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              From the Highlands to the distilleries of Speyside and Islay, every journey is designed around your interests, your pace and your preferences.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center px-6 py-2.5 rounded-md bg-accent text-accent-foreground font-medium text-sm hover:bg-gold-hover transition-colors"
            >
              More About Eddie →
            </Link>
          </div>
        </div>
      </section>

      {/* Parallax Banner */}
      <section
        className="parallax-section py-28 sm:py-36"
        style={{ backgroundImage: `url(${parallaxImage})` }}
      >
        <div className="parallax-overlay" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="font-heading text-2xl sm:text-3xl lg:text-4xl italic text-primary-foreground font-medium leading-relaxed">
            "Small groups, stunning landscapes, and stories that will stay with you forever"
          </p>
          <div className="mt-8">
            <Link
              to="/bespoke-tours"
              className="inline-flex items-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors"
            >
              Design Your Own Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              What Our <span className="text-primary">Guests</span> Say
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <img
              src={guestsGroup}
              alt="Happy tour guests enjoying the Scottish Highlands"
              className="rounded-lg w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
            <img
              src={guestsSelfie}
              alt="Tour guests taking a selfie on a Scottish adventure"
              className="rounded-lg w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-card border border-border rounded-lg p-8 text-center"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic mb-6 leading-relaxed">
                  "{t.text}"
                </p>
                <p className="font-heading font-semibold text-foreground">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book Direct */}
      <section className="section-padding bg-section-alt">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
              Why Book <span className="text-primary">Direct</span> with Eddie?
            </h2>
          </div>
          <ul className="max-w-3xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <li><strong className="text-foreground">Best price guaranteed</strong> — booking platforms add up to 27% commission. Book here and that money stays in your pocket.</li>
            <li><strong className="text-foreground">Free cancellation</strong> up to 7 days before your tour.</li>
            <li><strong className="text-foreground">Talk to us directly</strong> — message Eddie on WhatsApp, no call centres, no middlemen.</li>
            <li><strong className="text-foreground">Your tour, your pace</strong> — the route can be tailored to you. Want a shorter day, more photo stops, or to skip the long drive to Loch Ness? Just ask Eddie. Door-to-door pickup from your Edinburgh hotel included.</li>
            <li><strong className="text-foreground">Small groups only</strong> — maximum 6 guests in our Mercedes V-Class.</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-narrow mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Explore Scotland?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Whether you have a single day or a fortnight to spare, we'll craft an itinerary tailored to your unique preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/curated-tours"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors"
            >
              Browse Tours
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-md border border-primary-foreground/30 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
