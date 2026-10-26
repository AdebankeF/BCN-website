// GitHub sign-in for the blog editor (/admin), step 2 of 2: swap GitHub's code for a token and hand it
// to the editor window. The token only ever goes to this same site (postMessage to its own origin).
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = (request.headers.get('Cookie') || '').match(/decap_oauth_state=([^;]+)/)?.[1];
  if (!code || !state || state !== expected) return reply('error', { message: 'Sign-in expired. Close this window and try again.' });

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': 'bcn-website' },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) return reply('error', { message: data.error_description || 'GitHub sign-in failed.' });
  return reply('success', { token: data.access_token, provider: 'github' });
}

// Decap CMS's popup handshake: say "authorizing", wait for the editor to answer, then send the result.
function reply(status, content) {
  const message = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, '\\u003c');
  const html = `<!doctype html><meta charset="utf-8"><title>Signing in…</title><script>
    (function () {
      var message = ${message};
      window.addEventListener('message', function (e) {
        if (e.origin !== window.location.origin) return;
        window.opener.postMessage(message, e.origin);
      }, { once: true });
      window.opener.postMessage('authorizing:github', window.location.origin);
    })();
  </script>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': 'decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
    },
  });
}
