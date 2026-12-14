import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { InverseCtaBanner } from "@/components/InverseCtaBanner";
import { siteConfig } from "@/data/site-config";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      <article className="site-container max-w-3xl py-16 sm:py-24">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Insights
        </Link>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">
            {post.category}
          </span>
          <span className="text-xs font-medium text-muted">{post.date}</span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="site-heading text-foreground">{post.title}</h1>
        <p className="site-lead mt-6">{post.excerpt}</p>

        <div className="mt-8 border-t border-border pt-8 blog-article-content">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <blockquote>
            Looking for a{" "}
            <Link
              href="/social-media-marketing-agency-noida"
              className="font-bold text-accent underline"
            >
              social media marketing agency in Noida
            </Link>{" "}
            or need help executing this in {siteConfig.regionLabel}?{" "}
            <Link href="/free-consultation" className="font-bold text-accent underline">
              Book a free 30-minute strategy session →
            </Link>
          </blockquote>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Related */}
        <div className="mt-16 border-t border-border pt-10">
          <p className="site-eyebrow mb-4">Related reading</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="site-card group p-6"
              >
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-accent">
                  {r.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-foreground group-hover:text-accent">
                  {r.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-muted group-hover:text-accent">
                  Read article
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <InverseCtaBanner />
    </main>
  );
}
