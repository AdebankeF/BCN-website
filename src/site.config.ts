// Everything Banks may need to change without touching a page lives here.
// An empty link hides its button (or falls back to email), so nothing points nowhere.

export const site = {
  name: 'Black Catalyst Network',
  url: 'https://blackcatalystnetwork.ca',
  email: 'info@blackcatalystnetwork.ca',
  city: 'Calgary, Alberta',
  // Mission and goal, Banks's words (2026-10-25); replace the 2026-05-03 mission. The goal is a target, never a result.
  mission: 'Black Catalyst Network helps Black professionals and skilled newcomers land meaningful work in Canada faster, and helps employers hire them.',
  goal: '1 million Black professionals and skilled newcomers working in their chosen field by 2050.',
  // Land acknowledgement: the City of Calgary's version, with BCN's opening (Banks, 2026-10-26). In every footer,
  // here and in the career app; change both together.
  landAcknowledgement: [
    'Black Catalyst Network is based in Calgary, on the ancestral and traditional territory of the Blackfoot Confederacy, made up of the Siksika, Piikani, Amskaapipiikani and Kainai First Nations; the Îethka Nakoda Wîcastabi First Nations, comprised of the Chiniki, Bearspaw and Goodstoney First Nations; and the Tsuut’ina First Nation.',
    'Calgary is also homeland to the historic Northwest Métis and to the Otipemisiwak Métis Government, Métis Nation Battle River Territory (Nose Hill Métis District 5 and Elbow Métis District 6).',
    'We acknowledge all Indigenous people who have made Calgary their home.',
  ],
  bebc: 'B8001',
  careerApp: 'https://careers.blackcatalystnetwork.ca',
  resumeTemplate: 'https://careers.blackcatalystnetwork.ca/careers/resume-template/',

  // TODO(Banks): paste these in when ready.
  bookingUrl: 'https://calendar.app.google/YTeGdb58SaM6V5qJ6', // Google Calendar Appointment Schedule (Banks, 2026-10-24)
  // Job Testimonial Google Form (Banks, 2026-10-25). Same link as STORY_FORM_URL in the career app.
  storyFormUrl: 'https://forms.gle/svaFpCjj4Ar6eRz27',
  // Google Business Profile, for reviews (Banks, 2026-10-25). Same link as GOOGLE_REVIEW_URL in the career app.
  googleReviewUrl: 'https://maps.app.goo.gl/wp2SWk2LcFS8ABYY7',
  newsletterUrl: 'https://black-catalyst-network.kit.com/95470e8d03', // Kit sign-up form (Banks, 2026-10-24; Kit for now)
  social: {
    linkedin: 'https://www.linkedin.com/company/black-catalyst-network/', // Banks, 2026-10-24
    facebook: 'https://www.facebook.com/Blackcatalystnetwork', // Banks, 2026-10-24
    x: 'https://x.com/blackcatalystIn', // Banks, 2026-10-24
    instagram: 'https://www.instagram.com/blackcatalystnetwork', // Banks, 2026-10-24
    youtube: 'https://www.youtube.com/@BlackCatalystNetwork', // Banks, 2026-10-24 (channel UC8gldfwmjSV3zVTc_AdBaRA)
  },
};

// What BCN Talent fills, said broadly on purpose (Banks, 2026-10-24: a fixed role list boxes BCN in).
// The Alberta test-run roles in the BCN CLAUDE.md are the outreach focus, not a public limit.
// Roles that need a licence (engineering, healthcare, skilled trades) stay out.
export const talentFields =
  'Professional roles across finance and accounting, compliance, administration, project coordination, ' +
  'technology, customer success and marketing.';

// Intake survey: 565 newer members, 2026 (a sample, not the whole community). Banks cleared the
// percentages for public use on 2026-10-23. Always say "of the newer members we surveyed".
export const survey = {
  ontario: '52%',
  alberta: '26%',
  threePlusYears: '82%',
};

export const nav = [
  { href: '/employers/', label: 'For employers' },
  { href: '/resources/', label: 'For job seekers' },
  { href: '/our-story/', label: 'Our story' },
  { href: '/contact/', label: 'Contact' },
];

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
