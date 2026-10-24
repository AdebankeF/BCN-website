// Rebuilds the site once a day so new YouTube videos appear without anyone pushing a change.
// Needs BUILD_HOOK_URL in Netlify's environment variables (a build hook from Project configuration → Build & deploy).
export default async () => {
  const hook = process.env.BUILD_HOOK_URL;
  if (!hook) return new Response('BUILD_HOOK_URL is not set', { status: 200 });
  const res = await fetch(hook, { method: 'POST' });
  return new Response(`Rebuild requested: ${res.status}`);
};

export const config = { schedule: '@daily' };
