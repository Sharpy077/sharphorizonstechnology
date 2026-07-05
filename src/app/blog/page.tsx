import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Straight Answers About Small Business IT",
  description:
    "Practical, no-nonsense articles about IT costs, security, and Microsoft 365 for Australian small businesses.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950 sm:text-5xl">
        Straight answers about small business IT
      </h1>
      <p className="mt-4 text-lg text-ink-600">
        No fluff, no fearmongering, no "contact us to learn more" endings. Real
        numbers and practical advice for Australian businesses.
      </p>

      <div className="mt-12 space-y-8">
        {posts.length === 0 && (
          <p className="text-ink-500">Articles are on the way. Check back soon.</p>
        )}
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block rounded-2xl border border-ink-100 p-6 transition hover:border-horizon-300 hover:shadow-md sm:p-8"
          >
            <p className="text-sm text-ink-500">
              {new Date(post.date).toLocaleDateString("en-AU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-ink-950 group-hover:text-horizon-700">
              {post.title}
            </h2>
            <p className="mt-2 leading-relaxed text-ink-600">{post.description}</p>
            <span className="mt-3 inline-block font-semibold text-horizon-700">Read →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
