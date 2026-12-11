import type { Metadata } from "next";
import { BookOpen, FolderKanban, Sparkles } from "lucide-react";
import { BlogDirectoryClient } from "@/components/BlogDirectoryClient";
import { blogCategories, blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Digital marketing, web engineering, social media reels, and SEO insights from ClickRise Productions in Noida & Delhi NCR.",
};

export default function BlogPage() {
  return (
    <main id="main-content" className="bg-background pt-[76px] text-foreground">
      {/* Centered Hero */}
      <section className="border-b border-border py-14 text-center sm:py-20">
        <div className="site-container max-w-3xl">
          <p className="site-eyebrow mb-4">Expert insights &amp; tips</p>
          <h1 className="site-heading">
            Our Blog &amp; <span className="text-accent">Insights</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-foreground-soft sm:text-base">
            Practical playbooks, creative strategies, and technical guides from
            the ClickRise Productions team in Noida.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-foreground-soft">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5">
              <BookOpen className="h-3.5 w-3.5 text-accent" />
              {blogPosts.length} Guides &amp; Playbooks
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5">
              <FolderKanban className="h-3.5 w-3.5 text-accent" />
              {blogCategories.length} Categories
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Updated Regularly
            </span>
          </div>
        </div>
      </section>

      <BlogDirectoryClient />
    </main>
  );
}
