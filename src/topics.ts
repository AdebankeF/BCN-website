// Topic groups for the guides on For job seekers, in the order they appear (SEO audit, Banks 2026-12-05).
// Each guide picks one in /admin ("Topic"); public/admin/config.yml lists the same options.
export const TOPICS = [
  'Resumes and job offers',
  'Job search and interviews',
  'AI and data careers',
  'Career changes',
  'Regulated professions',
  'Hiring in Canada',
  'More guides',
] as const;
export type Topic = (typeof TOPICS)[number];
