import { MetadataRoute } from 'next';
import { PageSEO, Blog } from '@/models';
import { MOBILE_APPS_CATALOG } from '@/data/mobileApps';
import { normalizePathname, SITE_URL } from '@/lib/seo-utils';

export const dynamic = 'force-dynamic';

// Utility/policy, legacy redirecting, or junk paths that must NOT be submitted in sitemap.xml
const EXCLUDED_SITEMAP_PATHS = new Set([
  '/pricing/',
  '/refund-policy/',
  '/privacy-policy/',
  '/terms-conditions/',
  '/terms-conditons/',
  '/our-services/',
  '/australia/',
  '/canada/blog/',
  '/seo-training-internship-program/',
  '/dasdsadsad/',
  '/apply-for-job/',
  '/summer-training-apply/',
]);

function parseValidDate(raw?: string | Date | null): Date | undefined {
  if (!raw) return undefined;
  const d = raw instanceof Date ? raw : new Date(raw);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const corePaths = [
    '/',
    '/about-us/',
    '/how-we-work/',
    '/portfolio/',
    '/blog/',
    '/contact-us/',
    '/current-job-opening/',
    '/digital-marketing/',
    '/digital-marketing-packages-india/',
    '/our-services/seo-marketing-services/',
    '/our-services/web-designing/',
    '/our-services/web-development/',
    '/our-services/payment-gateway-integration/',
    '/our-services/web-based-softwares/',
    '/pay-per-click-ppc/',
    '/seo-packages/',
    '/social-media-optimization/',
    '/social-media-branding/',
    '/web-design/',
    '/ecommerce-packages/',
    '/logo-design/',
    '/content-writing/',
    '/mobile-apps-development/',
    '/canada/',
    '/canada/about-us/',
    '/canada/portfolio/',
    '/canada/contact-us/',
    '/canada/web-designing/',
    '/australia/about-us/',
    '/australia/blog/',
    '/australia/contact-us/',
    '/australia/digital-marketing/',
    '/australia/search-engine-optimization/',
    '/australia/web-design/',
    '/australia/web-development/',
    '/australia/pay-per-click/',
    ...MOBILE_APPS_CATALOG.map((app) => `/mobile-apps-development/${app.slug}/`),
  ];

  const entriesMap = new Map<string, MetadataRoute.Sitemap[number]>();

  const addEntry = (
    rawPath: string,
    opts: { lastModified?: Date; changeFrequency?: 'weekly' | 'monthly'; priority?: number }
  ) => {
    const clean = rawPath.trim();
    if (!clean) return;

    // Never include admin/api/uploads or legacy /blog/ redirect paths directly without normalizing
    const lower = clean.toLowerCase();
    if (
      lower.includes('/admin') ||
      lower.includes('/api') ||
      lower.includes('/uploads') ||
      lower.includes('test') && lower.includes('dasd')
    ) {
      return;
    }

    const normalized = normalizePathname(clean);
    if (EXCLUDED_SITEMAP_PATHS.has(normalized)) return;

    const url = `${SITE_URL}${normalized}`;
    if (!entriesMap.has(url)) {
      entriesMap.set(url, {
        url,
        ...(opts.lastModified ? { lastModified: opts.lastModified } : {}),
        changeFrequency: opts.changeFrequency ?? 'monthly',
        priority: opts.priority ?? 0.7,
      });
    }
  };

  for (const path of corePaths) {
    addEntry(path, {
      changeFrequency: 'weekly',
      priority: path === '/' ? 1.0 : 0.8,
    });
  }

  try {
    const dbPages = await PageSEO.findAll({ raw: true });
    for (const page of dbPages) {
      if (!page.pageUrl) continue;
      if (page.metaRobots && page.metaRobots.toLowerCase().includes('noindex')) {
        continue;
      }
      addEntry(page.pageUrl, {
        lastModified: parseValidDate(page.updatedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  } catch (error) {
    console.error('Error fetching PageSEO for sitemap:', error);
  }

  try {
    const blogs = await Blog.findAll({ raw: true });
    for (const blog of blogs as any[]) {
      if (!blog.slug) continue;
      if (blog.metaRobots && blog.metaRobots.toLowerCase().includes('noindex')) {
        continue;
      }

      const blogPath =
        blog.region === 'australia' ? `/australia/${blog.slug}/` : `/${blog.slug}/`;

      addEntry(blogPath, {
        lastModified: parseValidDate(blog.updatedAt) || parseValidDate(blog.date),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  } catch (error) {
    console.error('Error fetching Blogs for sitemap:', error);
  }

  return Array.from(entriesMap.values());
}
