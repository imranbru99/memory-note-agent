import { SiteShell } from "@/components/shells";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  return <SiteShell user={user}>{children}</SiteShell>;
}
