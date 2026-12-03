import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getAllBlogPosts } from "@/lib/blog";
import { BlogListPageView } from "@/components/pages/BlogListPageView";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const posts = getAllBlogPosts(locale);

  return <BlogListPageView locale={locale} dict={dict.blog} posts={posts} />;
}
