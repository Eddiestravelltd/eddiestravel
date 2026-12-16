import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { getPostBySlug } from "@/data/blog";
import { Calendar, ArrowLeft, User } from "lucide-react";
import { format } from "date-fns";

const BOKUN_CHANNEL = "8b956080-fe7f-4205-be74-066b84ab2ed2";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <Layout>
        <div className="section-padding text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`${post.title} | Eddie's Travel Scotland Blog`}
        description={post.metaDescription}
        canonical={`https://www.eddiestravel.co.uk/blog/${post.slug}`}
        ogType="article"
      />

      <article className="section-padding">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
            <span className="inline-flex items-center gap-2">
              <Calendar size={14} />
              <time>{format(new Date(`${post.date}T00:00:00`), "d MMMM yyyy")}</time>
            </span>
            <span className="inline-flex items-center gap-2">
              <User size={14} />
              {post.author}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
            {post.title}
          </h1>

          <img
            src={post.heroImage}
            alt={post.heroAlt}
            className="w-full rounded-lg mb-10 aspect-[16/9] object-cover"
          />

          <div className="font-body text-base sm:text-lg">
            {post.sections.map((section, i) => (
              <section key={i}>
                {section.heading && (
                  <h2 className="font-heading text-2xl sm:text-3xl font-semibold mt-10 mb-4">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j} className="text-foreground/90 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {post.faq && post.faq.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {post.faq.map((item, i) => (
                  <div key={i}>
                    <h3 className="font-heading text-lg font-semibold mb-2">{item.question}</h3>
                    <p className="text-foreground/90 leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {post.tourCta && (
            <section className="mt-14 bg-card border border-border rounded-lg p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-semibold mb-3">{post.tourCta.heading}</h2>
              <p className="text-muted-foreground leading-relaxed mb-2">{post.tourCta.blurb}</p>
              <p className="text-sm font-medium mb-6">{post.tourCta.priceNote}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={post.tourCta.pagePath}
                  className="inline-flex items-center px-6 py-2.5 rounded-md border border-border font-medium text-sm hover:text-primary transition-colors"
                >
                  {post.tourCta.pageLabel}
                </Link>
                {post.tourCta.bokunExperienceId && (
                  <button
                    className="bokunButton inline-flex items-center px-6 py-2.5 rounded-md bg-accent text-accent-foreground font-medium text-sm hover:bg-gold-hover transition-colors border-none cursor-pointer"
                    id={`bokun_blog_${post.slug.replace(/-/g, "_")}`}
                    data-src={`https://widgets.bokun.io/online-sales/${BOKUN_CHANNEL}/experience/${post.tourCta.bokunExperienceId}?partialView=1`}
                    data-testid="widget-book-button"
                  >
                    Book This Tour
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      </article>
    </Layout>
  );
};

export default BlogPost;
