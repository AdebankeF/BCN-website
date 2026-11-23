// llms.txt: a plain summary of the site for AI tools (same public rules as every page).
// Built at deploy time so every published guide is listed, including posts Banks adds through /admin.
import { publishedPosts } from '../posts';
import { site } from '../site.config';

export async function GET() {
  const posts = await publishedPosts();
  const guides = posts.map((p) => `- [${p.data.title}](${site.url}/resources/${p.id}/): ${p.data.description}`).join('\n');
  const text = `# Black Catalyst Network

> Black Catalyst Network (BCN) connects employers with experienced Black professionals across Canada. BCN Talent, its recruitment service, finds and screens candidates for hard-to-fill professional roles. Employers pay nothing upfront and only pay if they hire; pricing depends on the role. Candidates never pay. BCN is a certified Black business (BEBC #B8001).

Mission: ${site.mission}
Goal: ${site.goal}

## For employers
- [For employers](https://blackcatalystnetwork.ca/employers/): how BCN Talent works, who we recruit and questions employers ask
- [Capability statement (PDF)](https://blackcatalystnetwork.ca/downloads/BCN-capability-statement.pdf)

## For job seekers
- [For job seekers](https://blackcatalystnetwork.ca/resources/): free career app, resume template, job tracker, webinars, videos and guides
- [Job tracker (Excel)](https://blackcatalystnetwork.ca/downloads/BCN-job-tracker-template.xlsx): free spreadsheet to track applications, follow-ups and interviews
- [Webinars](https://blackcatalystnetwork.ca/webinars/): free live online sessions, past topics and recordings
- [BCN career app](https://careers.blackcatalystnetwork.ca): matches your experience to Canadian roles and shows your skill gaps
- [Free resume check](https://careers.blackcatalystnetwork.ca/careers/resume-check/): plain-language feedback on common Canadian resume problems, no account needed
- [What's my job called in Canada?](https://careers.blackcatalystnetwork.ca/careers/job-titles/): the Canadian names for job titles from other countries
- [Free ATS resume template](https://careers.blackcatalystnetwork.ca/careers/resume-template/): a free resume template that applicant tracking systems can read

## Guides for job seekers
${guides}

## About
- [Our story](https://blackcatalystnetwork.ca/our-story/): from Nigerian Canadian Life on X Spaces (2022) to a community of 3,000+ Black professionals across Canada
- [Contact](https://blackcatalystnetwork.ca/contact/): info@blackcatalystnetwork.ca
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
