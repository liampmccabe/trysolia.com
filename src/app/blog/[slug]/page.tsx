import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPost, getAllBlogPosts } from "@/lib/blog";
import { APP_NAME } from "@/lib/constants";
import { ShareSection } from "@/components/ui/ShareSection";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: `Post Not Found - ${APP_NAME}`,
    };
  }

  return {
    title: `${post.title} - ${APP_NAME}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  // Parse inline formatting (bold, code)
  const parseInlineFormatting = (text: string): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      // Check for bold **text**
      const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);
      // Check for inline code `text`
      const codeMatch = remaining.match(/`([^`]+)`/);

      let nextMatch: { index: number; length: number; node: React.ReactNode } | null = null;

      if (boldMatch && boldMatch.index !== undefined) {
        const candidate = {
          index: boldMatch.index,
          length: boldMatch[0].length,
          node: <strong key={key++} className="font-semibold text-light-900">{boldMatch[1]}</strong>
        };
        if (!nextMatch || candidate.index < nextMatch.index) {
          nextMatch = candidate;
        }
      }

      if (codeMatch && codeMatch.index !== undefined) {
        const candidate = {
          index: codeMatch.index,
          length: codeMatch[0].length,
          node: <code key={key++} className="bg-light-200 px-1.5 py-0.5 rounded text-sm font-mono">{codeMatch[1]}</code>
        };
        if (!nextMatch || candidate.index < nextMatch.index) {
          nextMatch = candidate;
        }
      }

      if (nextMatch) {
        if (nextMatch.index > 0) {
          parts.push(remaining.slice(0, nextMatch.index));
        }
        parts.push(nextMatch.node);
        remaining = remaining.slice(nextMatch.index + nextMatch.length);
      } else {
        parts.push(remaining);
        break;
      }
    }

    return parts.length === 1 && typeof parts[0] === 'string' ? parts[0] : parts;
  };

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let currentParagraph: string[] = [];
    let inList = false;
    let listItems: string[] = [];

    const flushParagraph = () => {
      if (currentParagraph.length > 0) {
        const text = currentParagraph.join(" ").trim();
        if (text) {
          elements.push(
            <p key={elements.length} className="text-light-700 leading-relaxed mb-6">
              {parseInlineFormatting(text)}
            </p>
          );
        }
        currentParagraph = [];
      }
    };

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={elements.length} className="list-disc pl-6 space-y-2 text-light-700 mb-6">
            {listItems.map((item, i) => (
              <li key={i}>{parseInlineFormatting(item)}</li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    lines.forEach((line) => {
      const trimmedLine = line.trim();

      // Handle images: ![alt](src)
      const imageMatch = trimmedLine.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imageMatch) {
        flushParagraph();
        flushList();
        const [, alt, src] = imageMatch;
        elements.push(
          <figure key={elements.length} className="my-12">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl corner-superellipse/2 bg-light-200 border border-light-300/50">
              {src.startsWith("/") ? (
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-light-500">
                  <div className="text-center">
                    <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm">{alt || "Image placeholder"}</span>
                  </div>
                </div>
              )}
            </div>
            {alt && <figcaption className="mt-2 text-center text-sm text-light-500">{alt}</figcaption>}
          </figure>
        );
        return;
      }

      if (trimmedLine.startsWith("## ")) {
        flushParagraph();
        flushList();
        elements.push(
          <h2
            key={elements.length}
            className="font-heading text-xl font-semibold text-light-900 mt-12 mb-6 text-pretty"
          >
            {parseInlineFormatting(trimmedLine.slice(3))}
          </h2>
        );
      } else if (trimmedLine.startsWith("- ")) {
        flushParagraph();
        inList = true;
        listItems.push(trimmedLine.slice(2));
      } else if (trimmedLine.match(/^\d+\. /)) {
        flushParagraph();
        inList = true;
        listItems.push(trimmedLine.replace(/^\d+\. /, ""));
      } else if (trimmedLine === "") {
        flushParagraph();
        if (inList) {
          flushList();
        }
      } else {
        if (inList) {
          flushList();
        }
        currentParagraph.push(trimmedLine);
      }
    });

    flushParagraph();
    flushList();

    return elements;
  };

  return (
    <div className="min-h-screen bg-light-50 pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Article */}
        <article>
          {/* Header */}
          <header className="mb-8">
            <p className="text-sm text-light-500 mb-4">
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
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-light-900 sm:text-4xl text-pretty">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-light-600">{post.description}</p>
          </header>

          {/* Content */}
          <div className="prose-dark">{renderContent(post.content)}</div>
        </article>

        {/* Share */}
        <ShareSection slug={post.slug} title={post.title} />
      </div>
    </div>
  );
}
