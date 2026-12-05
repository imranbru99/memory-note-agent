import Link from "next/link";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { one, shortStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Office journal" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <div className="split">
        <div>
          <p className="kicker">Journal</p>
          <h1>Essays on the shelf.</h1>
        </div>
        <Link className="btn btn-solid" href="/admin/blog/new">
          New essay
        </Link>
      </div>
      <Flash saved={one(query.saved)} ok="The journal was updated." />
      <div className="stack">
        {posts.map((post) => (
          <article className="card" key={post.id}>
            <p className="muted">
              {post.published ? "Published" : "Draft"} · {shortStamp(post.updatedAt)}
            </p>
            <h2>
              <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </>
  );
}
