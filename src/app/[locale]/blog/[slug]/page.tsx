import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { BlogPostPageView } from "@/components/pages/BlogPostPageView";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllBlogPosts(locale).map((post) => ({
      locale,
      slug: post.slug,
    }))
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const post = getBlogPostBySlug(locale, slug);
  if (!post) {
    notFound();
  }

  const dict = await getDictionary(locale);
  return <BlogPostPageView locale={locale} dict={dict.blog} post={post} />;
}
