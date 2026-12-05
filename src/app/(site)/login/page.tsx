import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { safeNextPath } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Kept Line desk.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const next = safeNextPath(typeof query.next === "string" ? query.next : "/dashboard");
  return (
    <div className="page">
      <div className="wrap stack">
        <p className="kicker">Sign in</p>
        <h1>Open your shelf.</h1>
        <LoginForm next={next} />
        <p>
          New here? <Link href="/register">Create a member account</Link>.
        </p>
      </div>
    </div>
  );
}
