// Past webinar flyers on /webinars/, newest first (Banks, 2026-10-26: all sessions can be shown).
// Source: Banks's Drive folder "Webinars Jpegs". Add a new flyer to public/images/webinars/ (640x800 JPEG)
// and a line here. Recordings are on YouTube, not here.
export interface Webinar {
  title: string;
  date?: string; // as printed on the flyer; leave out when the flyer has none
  speakers: string; // for the image's alt text
  image: string;
}

export const webinars: Webinar[] = [
  { title: 'Resume building workshop', date: 'September 26, 2026', speakers: 'Favour Omenai and Banks Falade', image: '2026-09-resume-building.jpg' },
  { title: 'Land your first Canadian interview', date: 'August 29, 2026', speakers: 'Ola Ayilara and Banks Falade', image: '2026-08-first-canadian-interview.jpg' },
  { title: 'AML and compliance', date: 'August 1, 2026', speakers: 'Uche Ughonu and Michael Oladekojo, moderated by Banks Falade', image: '2026-08-aml-compliance.jpg' },
  { title: 'UI/UX portfolio review', speakers: 'Ola Ayilara and Banks Falade', image: '2026-07-ui-ux-portfolio-review.jpg' },
  { title: 'Career positioning and resume building', date: 'July 11, 2026', speakers: 'Tim Akinbinu and Banks Falade', image: '2026-07-career-positioning.jpg' },
  { title: 'Same career, new country: a Canadian resume that works', date: 'July 5, 2026', speakers: 'Babafemi Okegbenro and Banks Falade', image: '2026-07-career-workshop.jpg' },
  { title: 'Get headhunted on LinkedIn', date: 'June 27, 2026', speakers: 'Ahmed Oyeleke and Banks Falade', image: '2026-06-linkedin.jpg' },
  { title: 'Resume workshop', date: 'June 20, 2026', speakers: 'Favour Omenai and Banks Falade', image: '2026-06-resume-workshop.jpg' },
  { title: 'Property management workshop', date: 'May 20, 2026', speakers: 'Emmanuel Olowo and Banks Falade', image: '2026-05-property-management.jpg' },
];
