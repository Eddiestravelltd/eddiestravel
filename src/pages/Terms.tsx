import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const Terms = () => (
  <Layout>
    <SEO
      title="Terms & Conditions | Eddie's Travel Scotland"
      description="Booking terms for Eddie's Travel Scotland private tours: per-group pricing, booking lead times, cancellation policy and insurance."
      canonical="https://www.eddiestravel.co.uk/terms"
    />
    <section className="container-narrow mx-auto section-padding max-w-3xl">
      <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Terms &amp; Conditions</h1>
      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Who we are</h2>
          <p>Eddie's Travel Scotland is operated by Eddie's Travel Edin Limited, registered in Scotland No. SC742540. Registered office: 197 King Street, Aberdeen AB24 5AH. Tours operate from Edinburgh. Contact: info@eddiestravel.co.uk · WhatsApp +44 7412 598775.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Prices</h2>
          <p>All tour prices are per group (the whole vehicle), not per person, and are charged in GBP. US dollar figures shown on this website are approximate, for guidance only. Standard tours carry a maximum of 6 guests in a Mercedes V-Class or equivalent. For larger groups, there is a possibility we could arrange a 16-seat minibus with a large luggage boot, subject to early booking, price to be confirmed.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Booking</h2>
          <p>Day tours can be booked up to 7 days before departure; multi-day tours up to 2 months before departure, so accommodation can be secured. Online bookings and card payments are processed securely through our booking platform (Bokun) and its payment provider, Stripe. We do not store your card details.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Cancellation</h2>
          <p>Day tours: free cancellation up to 7 days before your tour date, with a full refund. Cancellations within 7 days of the tour are not refunded.</p>
          <p className="mt-2">Multi-day tours: free cancellation up to 30 days before departure, with a full refund. Cancellations within 30 days of departure are not refunded, as accommodation and other arrangements will have been secured for you.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Your tour day</h2>
          <p>Door-to-door pick-up from your Edinburgh hotel is included on day tours unless stated otherwise. Routes may be adjusted on the day for weather, road conditions or closures; your driver-guide will discuss any change with you. Attraction entry tickets, meals and accommodation are included only where the tour description says so. Multi-day tour prices include the driver-guide's overnight accommodation, and no separate charge is made for it.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Liability</h2>
          <p>We hold hire-and-reward motor insurance and public liability insurance. Nothing in these terms limits liability that cannot be limited by law.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Terms;
