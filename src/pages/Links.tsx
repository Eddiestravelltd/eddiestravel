import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { CalendarCheck, Ship, Flag, MessageCircle, Phone, Mail, Facebook, Instagram, Star } from "lucide-react";

const featured = {
  label: "Leave Us a Review",
  sub: "Toured with us? Tell others how it went — it takes a minute",
href: "https://search.google.com/local/writereview?placeid=ChIJw3_g2q9LYA4RVgLRtG1Mn2M",
  icon: Star,
};

const external = [
  {
    label: "WhatsApp Us",
    sub: "Fastest reply — usually within the hour",
    href: "https://wa.me/447412598775",
    icon: MessageCircle,
  },
  {
    label: "Call +44 7412 598775",
    sub: "Speak to Eddie directly",
    href: "tel:+447412598775",
    icon: Phone,
  },
  {
    label: "Email Us",
    sub: "info@eddiestravel.co.uk",
    href: "mailto:info@eddiestravel.co.uk",
    icon: Mail,
  },
  {
    label: "Facebook",
    sub: "@EddiesTravelScotland",
    href: "https://www.facebook.com/EddiesTravelScotland",
    icon: Facebook,
  },
  {
    label: "Instagram",
    sub: "@eddiestravelltd",
    href: "https://www.instagram.com/eddiestravelltd/",
    icon: Instagram,
  },
];

const internal = [
  {
    label: "Book a Private Tour",
    sub: "Day tours from £695 per group — book direct & save",
    to: "/curated-tours",
    icon: CalendarCheck,
    primary: true,
  },
  {
    label: "Cruise Shore Excursions",
    sub: "Edinburgh ports £695 · Dundee £865 · Greenock on request",
    to: "/shore-excursions",
    icon: Ship,
    primary: false,
  },
  {
    label: "Golf Event Transfers",
    sub: "Airport, hotel & course chauffeur transfers",
    to: "/golf-tours",
    icon: Flag,
    primary: false,
  },
];

const Links = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Eddie's Travel Scotland — Links | Book Tours, WhatsApp, Social"
        description="All Eddie's Travel Scotland links in one place: book private Scotland tours direct, WhatsApp, phone, email, Facebook and Instagram."
        canonical="https://www.eddiestravel.co.uk/links"
      />
      <main className="max-w-md mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <img
            src="/images/eddie-vclass.jpg"
            alt="Eddie Ding beside his Mercedes V-Class on Calton Hill, Edinburgh"
            className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-accent"
            loading="eager"
          />
          <h1 className="font-heading text-2xl font-bold mb-1">Eddie's Travel Scotland</h1>
          <p className="text-sm text-muted-foreground">
            Private Scotland tours from Edinburgh
            <br />
            Mercedes V-Class · Up to 6 guests · Driver-guide
          </p>
        </div>

        <div className="space-y-3">
          <a
            href={featured.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 w-full px-5 py-4 rounded-full bg-accent text-accent-foreground font-semibold text-sm shadow hover:bg-gold-hover transition-colors"
          >
            <featured.icon size={20} className="shrink-0" />
            <span className="text-left">
              <span className="block">{featured.label}</span>
              <span className="block text-xs font-normal text-accent-foreground/80">
                {featured.sub}
              </span>
            </span>
          </a>

          {internal.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={
                item.primary
                  ? "flex items-center gap-3 w-full px-5 py-4 rounded-full bg-accent text-accent-foreground font-semibold text-sm shadow hover:bg-gold-hover transition-colors"
                  : "flex items-center gap-3 w-full px-5 py-4 rounded-full bg-card border border-border font-semibold text-sm hover:border-accent transition-colors"
              }
            >
              <item.icon size={20} className="shrink-0" />
              <span className="text-left">
                <span className="block">{item.label}</span>
                <span className={`block text-xs font-normal ${item.primary ? "text-accent-foreground/80" : "text-muted-foreground"}`}>
                  {item.sub}
                </span>
              </span>
            </Link>
          ))}

          {external.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center gap-3 w-full px-5 py-4 rounded-full bg-card border border-border font-semibold text-sm hover:border-accent transition-colors"
            >
              <item.icon size={20} className="shrink-0" />
              <span className="text-left">
                <span className="block">{item.label}</span>
                <span className="block text-xs font-normal text-muted-foreground">{item.sub}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-10">
          Eddie's Travel Edin Limited · Registered in Scotland No. SC742540
          <br />
          Tours operate from Edinburgh
        </p>
      </main>
    </div>
  );
};

export default Links;
