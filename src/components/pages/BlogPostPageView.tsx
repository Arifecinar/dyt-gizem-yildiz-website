import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import type { BlogPost } from "@/lib/blog";
import { Container } from "@/components/ui/Container";
import { MarginNote } from "@/components/ui/MarginNote";
import { MarkdownArticle } from "@/components/blog/MarkdownArticle";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";

interface BlogPostPageViewProps {
  locale: Locale;
  dict: Dictionary["blog"];
  post: BlogPost;
}

export function BlogPostPageView({
  locale,
  dict,
  post,
}: BlogPostPageViewProps) {
  return (
    <>
      <ReadingProgressBar label={dict.progressLabel} />

      <article className="bg-paper py-12 sm:py-20">
        <Container>
          <div className="mb-8">
            <Link
              href={getLocalizedPath("blog", locale)}
              className="border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors hover:border-olive hover:text-olive"
            >
              ← {dict.backToList}
            </Link>
          </div>

          <header className="max-w-3xl border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-muted">
              <span className="rounded-[3px] border border-line bg-surface px-2.5 py-0.5 text-olive">
                {post.category}
              </span>
              <time dateTime={post.date}>{post.date}</time>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="mt-4 font-serif text-3xl leading-[1.15] text-ink sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              {post.summary}
            </p>
          </header>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* Narrow editorial reading column */}
            <div className="max-w-2xl lg:col-span-8">
              <MarkdownArticle content={post.content} />

              <aside className="mt-12 rounded-[4px] border border-line bg-surface p-5 text-sm leading-relaxed text-ink-muted">
                {dict.disclaimer}
              </aside>
            </div>

            {/* Margin note column */}
            {post.marginNote ? (
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <MarginNote label={dict.marginHeading} accent="citrus">
                  {post.marginNote}
                </MarginNote>
              </div>
            ) : null}
          </div>
        </Container>
      </article>
    </>
  );
}
