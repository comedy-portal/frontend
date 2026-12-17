import type { MetadataRoute } from 'next'

import { blogArticles } from '@/content/blog'
import { TOP_SPECIAL_YEARS } from '@/utils/constants'
import { contentTypesDict } from '@/utils/dict/content-types'
import { buildAbsoluteUrl, buildContentTypeUrl, buildTopSpecialUrl } from '@/utils/helpers/urls'

// Static and listing pages only; the backend sitemap (see robots.ts) lists the entity pages
export default function sitemap(): MetadataRoute.Sitemap {
    const pages: MetadataRoute.Sitemap = [
        { url: buildAbsoluteUrl('/'), changeFrequency: 'daily', priority: 1 },
        { url: buildAbsoluteUrl('/content'), changeFrequency: 'daily', priority: 0.9 },
        ...contentTypesDict.map(({ slug }) => ({
            url: buildAbsoluteUrl(buildContentTypeUrl(slug)),
            changeFrequency: 'daily' as const,
            priority: 0.8,
        })),
        { url: buildAbsoluteUrl(buildTopSpecialUrl()), changeFrequency: 'daily', priority: 0.9 },
        ...TOP_SPECIAL_YEARS.map(year => ({
            url: buildAbsoluteUrl(buildTopSpecialUrl(year)),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        })),
        { url: buildAbsoluteUrl('/comedians'), changeFrequency: 'weekly', priority: 0.8 },
        { url: buildAbsoluteUrl('/comedians/groups'), changeFrequency: 'weekly', priority: 0.7 },
        { url: buildAbsoluteUrl('/venues'), changeFrequency: 'weekly', priority: 0.7 },
        { url: buildAbsoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.6 },
        ...blogArticles.map(article => ({
            url: buildAbsoluteUrl(`/blog/${article.slug}`),
            lastModified: article.date,
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        })),
        { url: buildAbsoluteUrl('/welcome'), changeFrequency: 'monthly', priority: 0.5 },
        { url: buildAbsoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.4 },
        { url: buildAbsoluteUrl('/faq'), changeFrequency: 'monthly', priority: 0.4 },
        { url: buildAbsoluteUrl('/legal/terms-of-use'), changeFrequency: 'yearly', priority: 0.2 },
        { url: buildAbsoluteUrl('/legal/privacy-policy'), changeFrequency: 'yearly', priority: 0.2 },
    ]

    return pages
}
