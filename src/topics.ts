// Topic clusters for the guides on For job seekers, in the order of the filter buttons (content plan, Banks 2026-12-05).
// Each guide picks one in /admin ("Topic"); public/admin/config.yml lists the same options.
// "Hiring in Canada" holds the one employer guide. It stays listed on For job seekers for now (Banks 2026-12-05:
// the employer pages are coming off the site until the business plan is final, and where this guide goes is open).
export const TOPICS = [
  'Job search foundations',
  'Career pivots',
  'Regulated professions',
  'AI and future skills',
  'Hiring in Canada',
] as const;
export type Topic = (typeof TOPICS)[number];
// The clusters shown on For job seekers (all of them, for now)
export const JOB_SEEKER_TOPICS = [...TOPICS];
