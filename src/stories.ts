// Member stories for For job seekers (Banks, 2026-10-24), from the "Job Testimonial Form (Responses)" sheet.
// Only people who answered "Yes", "Yes with my name" or "Yes but anonymously" to public sharing; never "Maybe" or
// "No". Shown by role only unless they chose "Yes with my name". Trimmed (marked …) to remove employer names,
// helpers' names, wages and anything off-rule; never reworded. `row` is the sheet row, for tracing consent.
export interface Story { row: number; quote: string; role: string; name?: string }

export const stories: Story[] = [
  { row: 35, name: 'Abiola', role: 'AML',
    quote: 'I applied for about 17 jobs between May 1st and May 12, applying the tips from the resume clinic. I got 3 interview invites and I got offers from 2 of the 3 interviews.' },
  { row: 4, role: 'Customer Service Representative',
    quote: 'I was getting interviews but never landed the job so when I got called for the final stage of this particular job, I knew I needed help. … I practiced the questions and it really helped a lot when I was interviewed. I got a call from the HR the next day and got the job.' },
  { row: 43, role: 'Senior Consultant',
    quote: 'When you hear about the resume clinics, you might think you know all about resumes. However, the “what-no-one-tells-you” and the street smartness are the biggest benefits of the clinic.' },
  { row: 31, role: 'Software Engineer',
    quote: 'I literally questioned my competence … But when I come back to the community, I find the strength to keep pushing, keep applying, because all I needed was just one “YES”.' },
  { row: 51, role: 'Estimator',
    quote: 'Been searching for about a year and decided to join the PMM Bootcamp to expand my knowledge and pivot. … Those 2 sessions improved my job search mindset and I secured some interviews.' },
  { row: 26, role: 'AML Associate',
    quote: 'Sometimes one person believing in you makes all the difference! … I walked into my interviews more confident and prepared … This community truly makes a difference!' },
];
