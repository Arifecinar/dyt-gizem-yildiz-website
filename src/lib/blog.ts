import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

export interface BlogPostMeta {
  slug: string;
  locale: Locale;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
  translationSlug: string;
  category: string;
  marginNote: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOG_ROOT = path.join(process.cwd(), "src", "content", "blog");

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, content: normalized.trim() };
  }

  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized.trim() };
  }

  const fmBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data: Record<string, string> = {};

  for (const line of fmBlock.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, content: body };
}

export function getAllBlogPosts(locale: Locale): BlogPostMeta[] {
  const dir = path.join(BLOG_ROOT, locale);
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  const posts = files.map((file): BlogPostMeta => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data } = parseFrontmatter(raw);

    return {
      slug,
      locale,
      title: data.title ?? slug,
      date: data.date ?? "2026-11-01",
      summary: data.summary ?? "",
      readingTime: data.readingTime ?? (locale === "tr" ? "4 dk okuma" : "4 min read"),
      translationSlug: data.translationSlug ?? slug,
      category: data.category ?? (locale === "tr" ? "Beslenme Notları" : "Notebook"),
      marginNote: data.marginNote ?? "",
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(
  locale: Locale,
  slug: string
): BlogPost | null {
  const mdPath = path.join(BLOG_ROOT, locale, `${slug}.md`);
  const mdxPath = path.join(BLOG_ROOT, locale, `${slug}.mdx`);
  const targetPath = fs.existsSync(mdPath)
    ? mdPath
    : fs.existsSync(mdxPath)
      ? mdxPath
      : null;

  if (!targetPath) {
    return null;
  }

  const raw = fs.readFileSync(targetPath, "utf8");
  const { data, content } = parseFrontmatter(raw);

  return {
    slug,
    locale,
    title: data.title ?? slug,
    date: data.date ?? "2026-11-01",
    summary: data.summary ?? "",
    readingTime: data.readingTime ?? (locale === "tr" ? "4 dk okuma" : "4 min read"),
    translationSlug: data.translationSlug ?? slug,
    category: data.category ?? (locale === "tr" ? "Beslenme Notları" : "Notebook"),
    marginNote: data.marginNote ?? "",
    content,
  };
}
