import { NextResponse } from "next/server";

export const revalidate = 900;
const USER = "gamer631";

type GitHubEvent = { id: string; type: string; repo: { name: string }; created_at: string; payload?: { commits?: Array<{ message?: string }>; action?: string; ref?: string } };

export async function GET() {
  try {
    const headers = { Accept: "application/vnd.github+json", "User-Agent": "PujanRautPortfolio", "X-GitHub-Api-Version": "2022-11-28" };
    const [profileResponse, eventsResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, { headers, next: { revalidate: 900 } }),
      fetch(`https://api.github.com/users/${USER}/events/public?per_page=12`, { headers, next: { revalidate: 900 } }),
    ]);
    if (!profileResponse.ok || !eventsResponse.ok) return NextResponse.json({ error: "GitHub API unavailable" }, { status: 503 });
    const profile = await profileResponse.json() as { public_repos: number; followers: number };
    const rawEvents = await eventsResponse.json() as GitHubEvent[];
    const events = rawEvents.slice(0, 7).map((event) => ({
      id: event.id,
      type: event.type,
      repo: event.repo.name,
      message: event.payload?.commits?.[0]?.message?.slice(0, 180) ?? event.payload?.action ?? event.payload?.ref ?? "Public repository activity",
      date: event.created_at,
      url: `https://github.com/${event.repo.name}`,
    }));
    return NextResponse.json({ publicRepos: profile.public_repos, followers: profile.followers, events, profileUrl: `https://github.com/${USER}` }, { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" } });
  } catch {
    return NextResponse.json({ error: "Unable to retrieve GitHub activity" }, { status: 503 });
  }
}
