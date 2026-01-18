import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog";
import { APP_NAME } from "@/lib/constants";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: `Blog - ${APP_NAME}`,
  description: `News, updates, and insights from the ${APP_NAME} team.`,
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="mb-16">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl">
            Blog
          </h1>
          <p className="mt-4 text-lg text-light-600">
            News, updates, and insights from the {APP_NAME} team.
          </p>
        </AnimatedSection>

        {/* Posts */}
        <div className="divide-y divide-light-200">
          {posts.map((post, index) => (
            <AnimatedSection key={post.slug} delay={index * 0.05} className={index === 0 ? "pb-12" : "py-12"}>
              <Link href={`/blog/${post.slug}`} className="block group">
                <article>
                  <p className="text-sm text-light-500 mb-3">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span className="mx-2">·</span>
                    <span>{post.author}</span>
                  </p>
                  <h2 className="font-heading text-xl font-semibold text-light-900 group-hover:text-coral-500 transition-colors sm:text-2xl">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-light-600">
                    {post.description}
                  </p>
                </article>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
