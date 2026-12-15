import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { golfTransferServices } from "@/data/golfTours";
const golfHero = "/images/golf-hero-st-andrews.webp";

const GolfTours = () => {
  return (
    <Layout>
      <SEO
        title="Scotland Golf Event Transfers | Airport, Hotel & Course Chauffeur"
        description="Private golf event transfers in Scotland — Mercedes V-Class chauffeur service between airports, hotels and golf courses, including Open Championship transport. Transport only; tee times and green fees are not arranged."
        canonical="https://www.eddiestravel.co.uk/golf-tours"
      />

      {/* Hero */}
      <section className="relative bg-section-alt overflow-hidden min-h-[280px] sm:min-h-[340px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={golfHero}
            alt="The Old Course at St Andrews at sunset"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width={1500}
            height={844}
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container-narrow mx-auto text-center py-20 sm:py-28 px-4">
          <p className="text-white/80 font-body text-sm uppercase tracking-[0.3em] mb-4">
            The Home of Golf
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4 text-white">
            Scotland <span className="text-primary">Golf Event</span> Transfers
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Dedicated Mercedes V-Class chauffeur transfers for golfers — airports, hotels, courses and championship events across Scotland.
          </p>
        </div>
      </section>

      {/* Transfer services */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
              VIP <span className="text-primary">Golf Transport</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dedicated chauffeur services for golfers — from airport meet-and-greet to multi-course tournament logistics.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-3">
              Please note: we provide transport only — we do not arrange tee times or green fees.
            </p>
          </div>

          <div className="space-y-16">
            {golfTransferServices.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
              >
                <img
                  src={service.image}
                  alt={`${service.title} — Scotland`}
                  className="w-full rounded-lg object-cover aspect-[4/3] bg-section-alt"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-heading text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="font-heading text-primary text-base mb-4">{service.tagline}</p>
                  <p className="text-muted-foreground mb-5 leading-relaxed">
                    {service.description}
                  </p>
                  <h4 className="font-heading text-sm font-semibold uppercase tracking-wider mb-3">
                    Service Includes
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle size={16} className="text-primary mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contact?tour=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center px-6 py-2.5 rounded-md bg-accent text-accent-foreground font-medium text-sm hover:bg-gold-hover transition-colors"
                  >
                    Request a Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-section-alt">
        <div className="container-narrow mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Book Your <span className="text-primary">Golf Transfer</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Tell us your dates, courses and group size, and we'll quote your transfers — airport pickups, hotel-to-course runs and full championship weeks.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-gold-hover transition-colors"
          >
            Contact Us for Pricing
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default GolfTours;
