import { NextResponse } from 'next/server';
import {
  getCachedSEOConfig,
  findPageSEOByPath,
  findBlogSEOBySlug,
  formatDynamicMetadata,
  cleanMetaText,
} from '@/lib/seo-utils';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get('path') || '/';

  try {
    const pageSeo = await findPageSEOByPath(path);
    if (pageSeo && pageSeo.title) {
      return NextResponse.json({ success: true, seo: pageSeo });
    }

    const lastSegment = path.split('?')[0].split('/').filter(Boolean).pop();
    if (lastSegment) {
      const blog = await findBlogSEOBySlug(lastSegment);
      if (blog) {
        return NextResponse.json({
          success: true,
          seo: {
            title: blog.metaTitle || blog.title,
            description: cleanMetaText(blog.metaDescription || blog.excerpt, 155),
          },
        });
      }
    }

    const region = path.startsWith('/canada')
      ? 'canada'
      : path.startsWith('/australia')
        ? 'australia'
        : 'global';
    const config = await getCachedSEOConfig(region);
    const businessName = config?.businessName || 'Fly Media Technology';
    const dynamicSeo = formatDynamicMetadata(path, businessName);

    return NextResponse.json({
      success: true,
      seo: dynamicSeo,
    });
  } catch {
    return NextResponse.json({
      success: true,
      seo: {
        title: 'Fly Media Technology | Digital Marketing Solutions',
        description:
          'Comprehensive digital marketing agency offering web design, SEO, SMO, and PPC solutions.',
      },
    });
  }
}
