# BCN website (candidate WordPress replacement)

A fast static site for blackcatalystnetwork.ca, built with Astro. WordPress stays live until Banks decides to switch.

Pages: Home · For employers · For job seekers (free tools, latest YouTube videos and the blog) · Our story · Contact. The header's "Career app" button goes to careers.blackcatalystnetwork.ca.

## Writing a blog post (no code)
1. Go to `blackcatalystnetwork.ca/admin` and log in with GitHub.
2. **For job seekers (guides) → New Post.** Fill in the title, a one-line summary, the date and the post. Add a cover image if you like.
3. **Save**, then set the status to **Ready** and click **Publish**. The site rebuilds itself in about a minute.

"Hide from the site" keeps a post as a draft.

You can also ask Claude Code: "write a Resources post about…", "fix the typo in…", "add a page for…".

## Links to fill in
`src/site.config.ts` holds the booking link (Google Calendar Appointment Schedule), the Kit newsletter form and social links. An empty link hides its button or falls back to an email to info@.

## Run it
Needs Node 22.23.4 or newer (Node 24 works). Versions are pinned exactly (`.npmrc` has `save-exact`). To upgrade: `npm install astro@<version>`, run `npm test`, then merge.
```
npm install
npm run dev        # http://localhost:4321
npm test           # builds, then checks the locked rules
```
To try the editor locally, run `npx decap-server` next to `npm run dev` and open http://localhost:4321/admin/.

`npm test` fails the build if a page shows the admin phone, "5,000", Buy Social, Calendly, WhatsApp, co-founder wording, "Olamide", Western Financial, a licence number, sponsorship claims or a BCN Talent fee amount. It also fails if the 90-day guarantee shows up anywhere except the BCN Talent section, or if any internal link is broken. Add a rule to `tests/site.test.mjs` whenever CLAUDE.md gains one.

## Capability statement
`public/downloads/BCN-capability-statement.pdf` is linked from For employers. Its source is `capability-statement/index.html` (one Letter page). To update it, edit the HTML and ask Claude Code to regenerate the PDF (it renders the page with Playwright). `npm test` checks the source against the same rules as the site: no phone number, no street address, no DEI or equity claims, no unconfirmed figures.

## Going live (Banks, one-time setup)
1. In Netlify, add a new site from the `AdebankeF/BCN-website` GitHub repo. `netlify.toml` covers the rest.
2. Turn on the editor's login: Netlify → Site configuration → Access & security → OAuth → Install provider → GitHub (with a GitHub OAuth app whose callback is `https://api.netlify.com/auth/done`).
3. Check the Netlify preview address. When you're happy, point the domain at Netlify in Namecheap DNS. Leave `careers.` pointing at the career app server.
4. **Weekly rebuild for new YouTube videos:** Project configuration → Build & deploy → Build hooks → Add build hook (name it "Weekly rebuild", branch main) and copy its link. Then Project configuration → Environment variables → Add a variable: key `BUILD_HOOK_URL`, value = that link. `netlify/functions/weekly-rebuild.mjs` then rebuilds the site every Monday, so the latest videos on For job seekers stay current. Without it, videos update whenever anything else changes.
5. Recreate any WordPress pages or posts worth keeping. Export them via WordPress → Tools → Export and give the file to Claude Code.

WooCommerce goes away. The Employment Accelerator is off the site for now (Banks, 2026-10-24).
