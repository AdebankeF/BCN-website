// The website on Cloudflare Workers: everything is the static site built into dist/ (with dist/_redirects),
// except the blog editor's GitHub sign-in at /api/auth and /api/callback (worker/oauth.js).
import { auth, callback } from './oauth.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/auth') return auth(request, env);
    if (pathname === '/api/callback') return callback(request, env);
    return env.ASSETS.fetch(request);
  },
};
