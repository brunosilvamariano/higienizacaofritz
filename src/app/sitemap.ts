import type { MetadataRoute } from 'next';
import { routes } from '@/config/routes';
import { site } from '@/config/site';
import socialImage from '@/assets/images/shared/fritz/social-share.jpg';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return routes
    .filter((route) => !route.path.startsWith('/informacoes/'))
    .map((route) => ({
      url: route.path === '/' ? site.url : `${site.url}${route.path}`,
      changeFrequency: 'monthly',
      priority: route.priority,
      images: [new URL(socialImage.src, site.url).href],
    }));
}
