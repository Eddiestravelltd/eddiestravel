import Layout from "@/components/Layout";
import SEO from "@/components/SEO";

const Privacy = () => (
  <Layout>
    <SEO
      title="Privacy Policy | Eddie's Travel Scotland"
      description="How Eddie's Travel Scotland handles your personal data: enquiry forms, bookings, payments and your rights."
      canonical="https://www.eddiestravel.co.uk/privacy"
    />
    <section className="container-narrow mx-auto section-padding max-w-3xl">
      <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">What we collect</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Enquiry forms: your name, email, optional phone/WhatsApp number and message. Form submissions are delivered to our mailbox (eddiestravel@outlook.com) via Formspree.</li>
            <li>Bookings: name, contact details and tour details you enter in our booking platform (Bokun). Card payments are handled by Stripe; we never see or store full card numbers.</li>
            <li>Messages: if you contact us by WhatsApp or email, we keep that conversation to manage your enquiry or booking.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">How we use it</h2>
          <p>Only to answer enquiries, run your tour, and meet legal and accounting obligations. We do not sell your data, and we do not use it for unrelated marketing.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Cookies &amp; analytics</h2>
          <p>This website does not use advertising trackers or analytics cookies. Our booking platform may set essential cookies to process your reservation.</p>
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-2">Your rights</h2>
          <p>You can ask us to show, correct or delete the personal data we hold about you at any time: eddiestravel@outlook.com.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Privacy;
