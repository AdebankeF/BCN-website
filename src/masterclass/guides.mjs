// Prompt guides from Emeka Paul's "Let AI apply for you" masterclass (Nov 28, 2026).
// Emeka agreed to share them publicly (Banks, 2026-11-28). The page /webinars/let-ai-apply-for-you/
// and the PDFs in public/downloads/ are both built from the .txt files here, so edit the text only there,
// then run `node src/masterclass/build-pdfs.mjs` to remake the PDFs.
// Edits from Emeka's original (Banks, 2026-11-28): "an immigrant from Nigeria" became "[COUNTRY]", and
// Prompt 10 no longer names or links the X account and template sheet it learned from.
// Format: "@day Title" starts a day, "@prompt Title" starts a prompt, every other line is prompt text.
import { readFileSync } from 'node:fs';

export const masterclass = {
  title: 'Let AI apply for you',
  host: 'Emeka Paul',
  date: 'November 28, 2026',
};

export const guides = [
  {
    slug: 'resume-cover-letter-prompt',
    title: 'Tailor your resume and cover letter',
    blurb: 'One master prompt that turns your resume and a job description into a tailored, ATS-friendly resume and cover letter, without inventing anything.',
    file: 'resume-cover-letter-prompt.txt',
    pdf: '/downloads/BCN-resume-cover-letter-prompt.pdf',
  },
  {
    slug: 'job-search-assistant-prompts',
    title: 'Set up your AI job search assistant',
    blurb: 'Eleven prompts, in order, to set up Muse or a similar AI agent as your job search partner: applications, an archive, cold outreach and LinkedIn networking.',
    file: 'muse-job-search-prompts.txt',
    pdf: '/downloads/BCN-AI-job-search-assistant-prompts.pdf',
  },
];

// Returns [{ day, prompts: [{ title, text }] }]
export function parseGuide(source) {
  const days = [];
  let day = null;
  let prompt = null;
  for (const line of source.split('\n')) {
    if (line.startsWith('@day ')) {
      day = { day: line.slice(5).trim(), prompts: [] };
      days.push(day);
    } else if (line.startsWith('@prompt ')) {
      if (!day) { day = { day: '', prompts: [] }; days.push(day); }
      prompt = { title: line.slice(8).trim(), text: '' };
      day.prompts.push(prompt);
    } else if (prompt) {
      prompt.text += line + '\n';
    }
  }
  for (const d of days) for (const p of d.prompts) p.text = p.text.trim();
  return days;
}

export function loadGuide(guide) {
  return parseGuide(readFileSync(new URL(`./${guide.file}`, import.meta.url), 'utf8'));
}
