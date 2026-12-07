"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitCommitHorizontal, Github } from "lucide-react";

type Activity = { id: string; type: string; repo: string; message: string; date: string; url: string };
type Payload = { publicRepos: number; followers: number; events: Activity[]; profileUrl: string };

export function GitHubActivity() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github", { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("GitHub unavailable"); return response.json() as Promise<Payload>; })
      .then(setData)
      .catch((cause: unknown) => { if (cause instanceof Error && cause.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, []);

  return (
    <div className="github-live">
      <div className="github-live-stats">
        <div><strong>{data ? data.publicRepos : "—"}</strong><span>PUBLIC REPOSITORIES</span></div>
        <div><strong>{data ? data.followers : "—"}</strong><span>FOLLOWERS</span></div>
        <a href="https://github.com/gamer631" target="_blank" rel="noreferrer">VIEW PROFILE <ArrowUpRight size={14} /></a>
      </div>
      <div className="activity-heading"><GitCommitHorizontal size={17} /><span>RECENT PUBLIC ACTIVITY</span><span className="activity-live-dot" /></div>
      {error ? <p className="muted-note">GitHub activity is temporarily unavailable. Visit the public profile for the latest updates.</p> : !data ? <p className="muted-note">Loading verified public activity…</p> : data.events.length ? (
        <div className="activity-list">{data.events.slice(0, 5).map((event) => <a className="activity-item" href={event.url} key={event.id} target="_blank" rel="noreferrer"><span className="activity-kind">{event.type.replace("Event", "").toUpperCase()}</span><span className="activity-message"><strong>{event.repo}</strong><small>{event.message}</small></span><time dateTime={event.date}>{new Date(event.date).toLocaleDateString("en", { month: "short", day: "numeric" })}</time><ArrowUpRight size={14} /></a>)}</div>
      ) : <p className="muted-note">No recent public events were returned by GitHub.</p>}
    </div>
  );
}
