import type { MetadataRoute } from 'next'

import { blogArticles } from '@/content/blog'
import { getSettings } from '@/services/settings/settings'
import { contentTypesDict } from '@/utils/dict/content-types'
import { buildAbsoluteUrl, buildArticleUrl, buildContentTypeUrl, buildTopSpecialUrl } from '@/utils/helpers/urls'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const settings = await getSettings()

    const pages: MetadataRoute.Sitemap = [
        { url: buildAbsoluteUrl('/'), changeFrequency: 'daily', priority: 1 },
        { url: buildAbsoluteUrl('/content'), changeFrequency: 'daily', priority: 0.9 },
        ...contentTypesDict.map(({ type }) => ({
            url: buildAbsoluteUrl(buildContentTypeUrl(type)),
            changeFrequency: 'daily' as const,
            priority: 0.8,
        })),
        { url: buildAbsoluteUrl(buildTopSpecialUrl()), changeFrequency: 'daily', priority: 0.9 },
        ...settings.topSpecials.years.map(year => ({
            url: buildAbsoluteUrl(buildTopSpecialUrl(year)),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        })),
        { url: buildAbsoluteUrl('/comedians'), changeFrequency: 'weekly', priority: 0.8 },
        { url: buildAbsoluteUrl('/comedians/groups'), changeFrequency: 'weekly', priority: 0.7 },
        { url: buildAbsoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.6 },
        ...blogArticles.map(article => ({
            url: buildAbsoluteUrl(buildArticleUrl(article.slug)),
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
