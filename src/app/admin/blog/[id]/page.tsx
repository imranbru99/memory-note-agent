import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit essay" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <p className="kicker">Essay</p>
      <h1>{post.title}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} ok="Essay saved." />
      <PostForm
        id={post.id}
        title={post.title}
        slug={post.slug}
        excerpt={post.excerpt}
        content={post.content}
        authorName={post.authorName}
        published={post.published}
      />
      <form action={deletePost} className="form-grid">
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Remove this essay
        </label>
        <button className="btn btn-danger" type="submit">
          Remove
        </button>
      </form>
    </>
  );
}
