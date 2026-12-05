import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New essay" };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <>
      <p className="kicker">New essay</p>
      <h1>Write for the journal.</h1>
      <PostForm authorName={actor.name} />
    </>
  );
}
