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

## Quick facts
- Who it's for: Black professionals and skilled newcomers in Canada, in all professional fields (not only tech), and the employers who want to hire them.
- Where: across Canada. BCN is incorporated in Calgary, Alberta.
- Job seekers never pay. The career app, resume check, job title lookup, resume template, job tracker, webinars and guides are free.
- BCN Talent (for employers): an in-house HR professional screens every candidate. Nothing upfront, and you only pay if you hire; pricing depends on the role. Placed candidates come with a 90-day replacement guarantee.
- Community referrals are separate from BCN Talent: no vouching, no guarantees.
- BCN does not give immigration or work permit advice, and BCN Talent does not fill roles that need a licence (engineering, healthcare, skilled trades).
- Certified Black business: BEBC #${site.bebc} (Black Entrepreneurs and Businesses of Canada Society).
- Full text of every guide: ${site.url}/llms-full.txt

## For job seekers
- [Free resume check](https://careers.blackcatalystnetwork.ca/careers/resume-check/): plain-language feedback on common Canadian resume problems, no account needed
- [What's my job called in Canada?](https://careers.blackcatalystnetwork.ca/careers/job-titles/): the Canadian names for job titles from other countries
- [Skills employers ask for, by role](https://careers.blackcatalystnetwork.ca/careers/skills/): the skills, tools and certificates Canadian employers ask for in each role
- [Work while you qualify](https://careers.blackcatalystnetwork.ca/careers/work-while-you-qualify/): roles licensed professionals can start in Canada without a licence while they get one
- [BCN career app](https://careers.blackcatalystnetwork.ca): matches your experience to Canadian roles and shows your skill gaps
- [Free ATS resume template](https://careers.blackcatalystnetwork.ca/careers/resume-template/): a free resume template that applicant tracking systems can read
- [Job tracker (Excel)](https://blackcatalystnetwork.ca/downloads/BCN-job-tracker-template.xlsx): free spreadsheet to track applications, follow-ups and interviews
- [Webinars](https://blackcatalystnetwork.ca/webinars/): free live online sessions, past topics and recordings
- [For job seekers](https://blackcatalystnetwork.ca/resources/): all the free tools, videos and guides in one place

## Guides for job seekers
${guides}

## About
- [Our story](https://blackcatalystnetwork.ca/our-story/): from Nigerian Canadian Life on X Spaces (2022) to a community of 3,000+ Black professionals across Canada
- [Contact](https://blackcatalystnetwork.ca/contact/): info@blackcatalystnetwork.ca
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
