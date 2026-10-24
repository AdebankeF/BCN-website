// Rebuilds the site once a week (Mondays) so new YouTube videos appear without anyone pushing a change.
// Weekly, not daily: each production deploy costs 15 of the free plan's 300 monthly Netlify credits
// (daily would be ~450 a month; weekly is ~60).
// Needs BUILD_HOOK_URL in Netlify's environment variables (a build hook from Project configuration → Build & deploy).
export default async () => {
  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) return new Response('BUILD_HOOK_URL is not set', { status: 200 });
  const res = await fetch(hook, { method: 'POST' });
  return new Response(`Rebuild requested: ${res.status}`);
};

export const config = { schedule: '0 13 * * 1' }; // Mondays 13:00 UTC (morning in Canada)
