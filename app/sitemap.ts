import { content } from '../lib/content';

const pages = ["","about","academics","campus","student-life","admissions","contact","news"];

export default async function sitemap() {
  const base = process.env.SITE_URL || 'https://www.nizamiaschool.com';
  const { news } = await content();
  return [...pages, ...news.map(({ id }) => 'news/' + id)].map((page) => ({
    url: base + '/' + page,
  }));
}
