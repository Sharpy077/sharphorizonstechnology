import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  faqs?: { question: string; answer: string }[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const PUBLISHED_DIR = path.join(process.cwd(), "content", "blog", "published");

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(PUBLISHED_DIR)) return [];
  return fs
    .readdirSync(PUBLISHED_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(PUBLISHED_DIR, file), "utf8");
      const { data } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? file),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        faqs: Array.isArray(data.faqs) ? data.faqs : undefined,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | null {
  const file = path.join(PUBLISHED_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    faqs: Array.isArray(data.faqs) ? data.faqs : undefined,
    content,
  };
}
