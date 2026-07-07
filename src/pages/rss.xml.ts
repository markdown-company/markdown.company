import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site';
import { itemTags } from '@/lib/taxonomy';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${siteConfig.title} — Articles`,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: [post.data.category, ...itemTags(post.data)],
      link: `/articles/${post.data.slug ?? post.id.replace(/\.md$/, '')}/`,
    })),
    customData: `<language>en</language>`,
  });
}
