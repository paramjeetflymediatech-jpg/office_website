import { cache } from 'react';
import { SEOConfig, PageSEO, Blog } from '@/models';

export const SITE_URL = 'https://flymediatech.com';
export const DEFAULT_LOGO_URL = `${SITE_URL}/logo.png`;
const BROKEN_LOGO_PATH = '/uploads/2024/03/logo_fly_media_technology1-1.png';

/**
 * Normalize a pathname to match `trailingSlash: true` and redirect rules:
 * - Always starts with `/`
 * - Strips query string & hash
 * - Collapses duplicate slashes
 * - Rewrites `/blog/:slug` -> `/:slug/` and `/australia/blog/:slug` -> `/australia/:slug/`
 * - Ends with `/` (including `/` itself)
 */
export function normalizePathname(rawPath: string): string {
  if (!rawPath) return '/';
  let clean = rawPath.split('?')[0].split('#')[0].trim();
  if (!clean.startsWith('/')) clean = `/${clean}`;
  clean = clean.replace(/\/+/g, '/');

  if (clean === '/index' || clean === '/index/') return '/';

  // Normalize redirected blog URLs to their canonical final destinations
  const auBlogMatch = clean.match(/^\/australia\/blog\/([^/]+)\/?$/i);
  if (auBlogMatch) {
    clean = `/australia/${auBlogMatch[1]}`;
  } else {
    const globalBlogMatch = clean.match(/^\/blog\/([^/]+)\/?$/i);
    if (globalBlogMatch) {
      clean = `/${globalBlogMatch[1]}`;
    } else {
      const caBlogMatch = clean.match(/^\/canada\/blog\/([^/]+)\/?$/i);
      if (caBlogMatch) {
        clean = `/${caBlogMatch[1]}`;
      }
    }
  }

  return clean.endsWith('/') ? clean : `${clean}/`;
}

/**
 * Normalize any canonical URL or path stored in DB into a valid HTTPS trailing-slash URL.
 */
export function normalizeCanonicalUrl(rawUrl?: string | null, fallbackPath = '/'): string {
  const fallback = `${SITE_URL}${normalizePathname(fallbackPath)}`;
  if (!rawUrl || !rawUrl.trim()) return fallback;

  let value = rawUrl.trim();
  value = value
    .replace(/^https?:\/\/(www\.)?flymediatech\.com/i, '')
    .replace(/^https?:\/\/localhost(:\d+)?/i, '');

  if (/^https?:\/\//i.test(value)) {
    // External canonical URL left intact if valid
    return value;
  }

  return `${SITE_URL}${normalizePathname(value)}`;
}

export function normalizeAssetUrl(rawUrl?: string | null): string {
  if (!rawUrl || !rawUrl.trim()) return DEFAULT_LOGO_URL;
  let value = rawUrl.trim();
  if (value.includes('localhost')) {
    value = value.replace(/https?:\/\/localhost(:\d+)?/i, SITE_URL);
  }
  if (value.includes(BROKEN_LOGO_PATH)) {
    return DEFAULT_LOGO_URL;
  }
  if (value.startsWith('/')) {
    return `${SITE_URL}${value}`;
  }
  return value;
}

export function cleanMetaText(text?: string | null, maxLength = 155): string {
  if (!text) return '';
  const stripped = text
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (stripped.length <= maxLength) return stripped;
  return stripped.slice(0, maxLength - 1).trimEnd() + '…';
}

export function formatDynamicMetadata(path: string, businessName = 'Fly Media Technology') {
  const normalized = normalizePathname(path);
  if (normalized === '/') {
    return {
      title: `${businessName} | Result-Oriented Digital Marketing Solutions`,
      description:
        'Make your business reach new heights of digital success through our comprehensive range of digital marketing solutions including SEO, SMO, Web Design, and PPC.',
    };
  }

  const segments = normalized.replace(/^\/+|\/+$/g, '').split('/');
  const lastSegment = segments[segments.length - 1] || '';

  let formattedTitle = lastSegment
    .split('-')
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : ''))
    .join(' ');

  formattedTitle = formattedTitle
    .replace(/\bSeo\b/g, 'SEO')
    .replace(/\bSmo\b/g, 'SMO')
    .replace(/\bPpc\b/g, 'PPC')
    .replace(/\bAi\b/g, 'AI')
    .replace(/\bSmm\b/g, 'SMM')
    .replace(/\bNabh\b/g, 'NABH');

  return {
    title: `${formattedTitle} | ${businessName}`,
    description: `Expert ${formattedTitle} solutions by ${businessName}. Partner with our specialized team to accelerate your digital growth and maximize ROI.`,
  };
}

/**
 * Verified regional route equivalence groups for valid hreflang alternates.
 * Every URL in a group must actually resolve with HTTP 200.
 */
const HREFLANG_GROUPS: Array<Partial<Record<'en-IN' | 'en-CA' | 'en-AU' | 'x-default', string>>> = [
  {
    'en-IN': '/',
    'en-CA': '/canada/',
    'en-AU': '/australia/about-us/',
    'x-default': '/',
  },
  {
    'en-IN': '/about-us/',
    'en-CA': '/canada/about-us/',
    'en-AU': '/australia/about-us/',
    'x-default': '/about-us/',
  },
  {
    'en-IN': '/contact-us/',
    'en-CA': '/canada/contact-us/',
    'en-AU': '/australia/contact-us/',
    'x-default': '/contact-us/',
  },
  {
    'en-IN': '/portfolio/',
    'en-CA': '/canada/portfolio/',
    'x-default': '/portfolio/',
  },
  {
    'en-IN': '/blog/',
    'en-AU': '/australia/blog/',
    'x-default': '/blog/',
  },
  {
    'en-IN': '/our-services/web-designing/',
    'en-CA': '/canada/web-designing/',
    'en-AU': '/australia/web-design/',
    'x-default': '/our-services/web-designing/',
  },
  {
    'en-IN': '/our-services/web-development/',
    'en-AU': '/australia/web-development/',
    'x-default': '/our-services/web-development/',
  },
  {
    'en-IN': '/our-services/seo-marketing-services/',
    'en-AU': '/australia/search-engine-optimization/',
    'x-default': '/our-services/seo-marketing-services/',
  },
  {
    'en-IN': '/pay-per-click-ppc/',
    'en-AU': '/australia/pay-per-click/',
    'x-default': '/pay-per-click-ppc/',
  },
  {
    'en-IN': '/seo-packages/',
    'en-AU': '/australia/seo-packages/',
    'x-default': '/seo-packages/',
  },
  {
    'en-IN': '/social-media-branding/',
    'en-AU': '/australia/social-media-branding/',
    'x-default': '/social-media-branding/',
  },
  {
    'en-IN': '/social-media-optimization/',
    'en-AU': '/australia/social-media-marketing/',
    'x-default': '/social-media-optimization/',
  },
  {
    'en-IN': '/digital-marketing/',
    'en-AU': '/australia/digital-marketing/',
    'x-default': '/digital-marketing/',
  },
  {
    'en-IN': '/ecommerce-packages/',
    'en-AU': '/australia/ecommerce-website-development/',
    'x-default': '/ecommerce-packages/',
  },
  {
    'en-IN': '/logo-design/',
    'en-AU': '/australia/logo-design-sydney/',
    'x-default': '/logo-design/',
  },
];

export function getHreflangAlternates(pathname: string): Record<string, string> | undefined {
  const normalized = normalizePathname(pathname);
  const group = HREFLANG_GROUPS.find((entry) => Object.values(entry).includes(normalized));
  if (!group) return undefined;

  const languages: Record<string, string> = {};
  for (const [lang, path] of Object.entries(group)) {
    if (path) {
      languages[lang] = `${SITE_URL}${path}`;
    }
  }
  return Object.keys(languages).length > 1 ? languages : undefined;
}

// Lightweight 30s in-memory cache so SSR requests avoid scanning 934 PageSEO rows repeatedly
let pageSeoCache: { data: any[]; expiresAt: number } | null = null;
const seoConfigCache = new Map<string, { data: any; expiresAt: number }>();

export function invalidateSeoCaches() {
  pageSeoCache = null;
  seoConfigCache.clear();
}

export const getCachedSEOConfig = cache(async (region: string = 'global') => {
  const now = Date.now();
  const cached = seoConfigCache.get(region);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  try {
    let config = await SEOConfig.findOne({ where: { region }, raw: true });
    if (!config && region !== 'global') {
      config = await SEOConfig.findOne({ where: { region: 'global' }, raw: true });
    }
    if (!config) {
      config = await SEOConfig.findOne({ where: { id: 1 }, raw: true });
    }
    const plain = config ? JSON.parse(JSON.stringify(config)) : null;
    seoConfigCache.set(region, { data: plain, expiresAt: now + 30_000 });
    return plain;
  } catch (err) {
    console.error('[SEO] Error fetching SEOConfig:', err);
    return null;
  }
});

export const getCachedAllPageSEOs = cache(async () => {
  const now = Date.now();
  if (pageSeoCache && pageSeoCache.expiresAt > now) {
    return pageSeoCache.data;
  }

  try {
    const rows = await PageSEO.findAll({ raw: true });
    const plain = JSON.parse(JSON.stringify(rows));
    pageSeoCache = { data: plain, expiresAt: now + 30_000 };
    return plain;
  } catch (err) {
    console.error('[SEO] Error fetching PageSEOs:', err);
    return [];
  }
});

export const findPageSEOByPath = cache(async (pathname: string) => {
  const cleanTarget = normalizePathname(pathname).replace(/^\/+|\/+$/g, '');
  const rawClean = pathname.split('?')[0].replace(/^\/+|\/+$/g, '');
  const allRows = await getCachedAllPageSEOs();

  return (
    allRows.find((item: any) => {
      const itemPath = (item.pageUrl || '').split('?')[0].replace(/^\/+|\/+$/g, '');
      return itemPath === cleanTarget || itemPath === rawClean;
    }) || null
  );
});

export const findBlogSEOBySlug = cache(async (slug?: string) => {
  if (!slug) return null;
  try {
    const blog = await Blog.findOne({ where: { slug }, raw: true });
    return blog ? JSON.parse(JSON.stringify(blog)) : null;
  } catch {
    return null;
  }
});
