import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { fetchMe } from "../lib/api";
import { createAuthClient, verifiedToken } from "../lib/auth/server";
import { contactHref } from "../lib/contact";
import { MarketingPage } from "./marketing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shoulder — See the game take shape",
  description:
    "A coach-led way to turn match film into a few meaningful moments for each player.",
  robots: { index: true, follow: true },
};

export default async function Home() {
  const store = await cookies();
  let token: string | null = null;
  try {
    // Proxy owns refresh writes before this read-only server component. Auth
    // misconfiguration must not take down the public homepage.
    const client = createAuthClient({ getAll: () => store.getAll() });
    token = await verifiedToken(client);
  } catch {
    token = null;
  }
  if (!token) {
    // Access is by request (ADR 0029): only local dev and Vercel previews show
    // the sign-in links, so any other production build hides them.
    const showSignIn =
      process.env.NODE_ENV !== "production" ||
      process.env.VERCEL_ENV === "preview";
    return (
      <MarketingPage contactHref={contactHref()} showSignIn={showSignIn} />
    );
  }
  // Roles come from team membership in the database, never from the route,
  // a cookie, a query parameter, or client state. No role and an unavailable
  // API both land on the neutral signed-in page, which grants nothing.
  const me = await fetchMe(token);
  if (me?.roles.includes("coach")) redirect("/coach/roster");
  if (me?.roles.includes("player") && me.player) redirect("/player");
  redirect("/auth/session");
}
