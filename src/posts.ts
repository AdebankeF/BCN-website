import { getCollection } from 'astro:content';

// Published posts, newest first. Drafts never reach the live site.
export async function publishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Words too common across the guides to say two of them are about the same thing.
const COMMON = new Set(
  ('a an and are as at be by can for from get going here how in into is it its job jobs move newcomers new ' +
   'not of on or out practical rules than that the their there this to what when where who why will with ' +
   'work you your canada canadian internationally trained ' +
   // Generic career words (SEO audit, 2026-12-05): without them, guides matched on wording, not topic
   'career careers guide role roles experience tips steps interview').split(' '),
);
const words = (text: string) =>
  new Set(text.toLowerCase().match(/[a-z][a-z.]+/g)?.map((w) => w.replace(/\.$/, '')).filter((w) => w.length > 2 && !COMMON.has(w)));

// Up to `count` other guides for the end of a guide: the ones sharing the most words in their
// title and description first, newest first on a tie. Every guide gets linked from others this way,
// including posts Banks adds through /admin, with nothing to maintain by hand.
// Guides in the same topic cluster come first (content plan, 2026-12-05: link sideways within a cluster).
export function relatedPosts<T extends { id: string; data: { title: string; description: string; date: Date; topic?: string } }>(
  post: T,
  all: T[],
  count = 3,
): T[] {
  const mine = words(`${post.data.title} ${post.data.description}`);
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, same: p.data.topic === post.data.topic ? 1 : 0, shared: [...words(`${p.data.title} ${p.data.description}`)].filter((w) => mine.has(w)).length }))
    .sort((a, b) => b.same - a.same || b.shared - a.shared || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .slice(0, count)
    .map(({ p }) => p);
}
