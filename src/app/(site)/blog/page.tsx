import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { shortStamp } from "@/lib/format";

export const metadata: Metadata = {
  title: "Journal",
  description: "Essays from the Kept Line shelf about one sentence, the month count, and the name-and-date CSV.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="page">
      <div className="wrap stack-lg">
        <div>
          <p className="kicker">Journal</p>
          <h1>Notes about the shelf.</h1>
          <p className="lede">Essays from the office. They describe the product. They are not kept lines.</p>
        </div>
        <div className="stack">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <p className="muted">{shortStamp(post.publishedAt)} · {post.authorName}</p>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
