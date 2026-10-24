// Structured data for search engines and AI answer tools (SEO/AEO, 2026-10-24).
import { site, talentFields } from './site.config';

// JSON for a <script type="application/ld+json"> block; < and > are escaped so text can't close the tag.
export const ldJson = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/images/logo.png`,
  email: site.email,
  description:
    'Black Catalyst Network connects employers with experienced Black professionals across Canada. ' +
    'BCN Talent recruits for hard-to-fill professional roles; candidates never pay.',
  areaServed: 'CA',
  // Only profiles Banks confirmed (site.config.ts)
  sameAs: Object.values(site.social).filter(Boolean),
});

// Employer FAQ on /employers/: the visible questions and the FAQPage schema both come from this list.
// Wording follows the locked BCN Talent terms; nothing here mixes in the community-referral promise.
export const employerFaq: [string, string][] = [
  ['What is BCN Talent?',
    'BCN Talent is the recruitment service of Black Catalyst Network. We find, screen and shortlist experienced professionals for hard-to-fill roles.'],
  ['What roles do you fill?',
    `${talentFields} Tell us the role you're struggling to fill.`],
  ['How are candidates screened?',
    'An in-house HR professional screens every candidate before you see them.'],
  ['How does pricing work?',
    'You pay one flat fee when you hire. Candidates never pay. Contact us for pricing.'],
  ['Is there a guarantee?',
    'Placed candidates come with a 90-day replacement guarantee.'],
  ['Where are your candidates?',
    'Across Canada. BCN is a community of 3,000+ Black professionals, many of them internationally trained, and we are starting with employers in Alberta.'],
  ['Is BCN a certified Black business?',
    `Yes. BCN is certified by the Black Entrepreneurs and Businesses of Canada Society, certificate #${site.bebc}.`],
];

export const faqSchema = (faq: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
