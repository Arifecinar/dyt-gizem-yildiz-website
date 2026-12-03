import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { getLocalizedPath } from "@/i18n/routes";
import type { BlogPostMeta } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ArrowRightIcon } from "@/components/icons/UiIcons";

interface BlogListPageViewProps {
  locale: Locale;
  dict: Dictionary["blog"];
  posts: BlogPostMeta[];
}

export function BlogListPageView({
  locale,
  dict,
  posts,
}: BlogListPageViewProps) {
  const [leadPost, ...otherPosts] = posts;
  const basePath = getLocalizedPath("blog", locale);

  return (
    <>
      <PageHero stamp={dict.stamp} title={dict.title} subtitle={dict.subtitle} />

      <Section tone="paper" bordered={false}>
        {posts.length === 0 ? (
          <Card className="mx-auto max-w-xl text-center">
            <p className="text-base text-ink-muted">{dict.emptyState}</p>
          </Card>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {leadPost ? (
              <article className="flex flex-col justify-between rounded-[5px] border border-line bg-surface p-7 shadow-[5px_5px_0_0_#d9d1bf] sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-muted">
                    <span className="rounded-[3px] border border-line bg-paper px-2.5 py-0.5 text-olive">
                      {leadPost.category}
                    </span>
                    <time dateTime={leadPost.date}>{leadPost.date}</time>
                    <span>·</span>
                    <span>{leadPost.readingTime}</span>
                  </div>
                  <h2 className="mt-5 font-serif text-3xl leading-snug text-ink sm:text-4xl">
                    <Link
                      href={`${basePath}/${leadPost.slug}`}
                      className="underline-offset-4 hover:text-olive hover:underline"
                    >
                      {leadPost.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-base leading-[1.7] text-ink-muted sm:text-lg">
                    {leadPost.summary}
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-line">
                  <Link
                    href={`${basePath}/${leadPost.slug}`}
                    className="group inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-medium text-ink hover:border-olive hover:text-olive"
                  >
                    <span>{dict.readMore}</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ) : null}

            <div className="divide-y divide-line rounded-[5px] border border-line bg-surface lg:col-span-5">
              {otherPosts.map((post) => (
                <article key={post.slug} className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-muted">
                    <span className="font-medium text-olive">
                      {post.category}
                    </span>
                    <span>·</span>
                    <time dateTime={post.date}>{post.date}</time>
                    <span>·</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-serif text-2xl leading-snug text-ink">
                    <Link
                      href={`${basePath}/${post.slug}`}
                      className="underline-offset-4 hover:text-olive hover:underline"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {post.summary}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`${basePath}/${post.slug}`}
                      className="group inline-flex items-center gap-1.5 border-b border-ink pb-0.5 text-sm font-medium text-ink hover:border-olive hover:text-olive"
                    >
                      <span>{dict.readMore}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
