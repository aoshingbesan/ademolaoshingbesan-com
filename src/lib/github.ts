// GitHub doesn't expose contribution counts through a public API, but the
// contribution-graph HTML it serves at /users/<username>/contributions
// (the same endpoint the profile page's calendar uses) embeds a plain-text
// summary like "367 contributions in the last year" — that's what we scrape
// here, once per year, to get real per-year totals without needing a token.

const USER_AGENT = "ademolaoshingbesan-com";

function parseContributionCount(html: string): number | null {
  const match = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s*contributions?/,
  );
  if (!match) return null;
  return Number(match[1].replace(/,/g, ""));
}

async function getJoinYear(username: string): Promise<number> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": USER_AGENT },
      // Account creation date never changes — cache generously.
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const data = (await res.json()) as { created_at?: string };
    if (!data.created_at) throw new Error("No created_at in response");
    return new Date(data.created_at).getFullYear();
  } catch {
    return new Date().getFullYear();
  }
}

export type YearlyContributions = { year: number; count: number };

export async function getGithubContributionsByYear(
  username: string,
): Promise<YearlyContributions[]> {
  const joinYear = await getJoinYear(username);
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - joinYear + 1 },
    (_, i) => currentYear - i,
  );

  return Promise.all(
    years.map(async (year) => {
      try {
        const res = await fetch(
          `https://github.com/users/${username}/contributions?from=${year}-01-01&to=${year}-12-31`,
          { headers: { "User-Agent": USER_AGENT }, next: { revalidate: 60 * 60 } },
        );
        if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
        const html = await res.text();
        return { year, count: parseContributionCount(html) ?? 0 };
      } catch {
        return { year, count: 0 };
      }
    }),
  );
}
