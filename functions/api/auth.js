// GitHub sign-in for the blog editor (/admin), step 1 of 2: send the editor to GitHub.
// Cloudflare Pages runs this as a Pages Function. Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET
// (a GitHub OAuth app whose callback is <site>/api/callback) in the Pages project's variables.
export async function onRequestGet({ request, env }) {
  if (!env.GITHUB_CLIENT_ID) return new Response('Blog editor sign-in is not set up yet (GITHUB_CLIENT_ID).', { status: 500 });
  const origin = new URL(request.url).origin;
  const state = crypto.randomUUID();
  const github = new URL('https://github.com/login/oauth/authorize');
  github.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  github.searchParams.set('redirect_uri', `${origin}/api/callback`);
  github.searchParams.set('scope', 'repo,user');
  github.searchParams.set('state', state);
  return new Response(null, {
    status: 302,
    headers: {
      Location: github.toString(),
      'Set-Cookie': `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    },
  });
}
