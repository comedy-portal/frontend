import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, TELEGRAM_CHANNEL_URL } from '@/utils/constants'
import { ContentType } from '@/utils/enums/common'
import { assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { getPlatformUrl } from '@/utils/helpers/links'
import {
    buildAbsoluteUrl,
    buildComedianUrl,
    buildContentTypeUrl,
    buildContentUrl,
    buildGroupUrl,
    buildVenueUrl,
} from '@/utils/helpers/urls'
import { BlogArticle } from '@/utils/types/blog'
import { IComedian } from '@/utils/types/comedian'
import { IComedianBaseData, IGroupBaseData, ILink } from '@/utils/types/common'
import { IContent } from '@/utils/types/content'
import { IGroup } from '@/utils/types/group'
import { IVenue } from '@/utils/types/venues'

export type JsonLdData = Record<string, unknown>

type BreadcrumbItem = {
    name: string
    path: string
}

const SCHEMA_CONTEXT = 'https://schema.org'
const ORGANIZATION_ID = buildAbsoluteUrl('/#organization')
const WEBSITE_ID = buildAbsoluteUrl('/#website')

// Section: Serialization

// `<` is escaped so a `</script>` inside user or CMS text cannot close the script tag
export const serializeJsonLd = (data: JsonLdData | JsonLdData[]): string => {
    return JSON.stringify(data).replace(/</g, '\\u003c')
}

// Section: Site

export const buildOrganizationSchema = (): JsonLdData => {
    return {
        '@context': SCHEMA_CONTEXT,
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: 'Comedy Portal',
        url: buildAbsoluteUrl('/'),
        logo: buildAbsoluteUrl('/icons/icon-512.png'),
        email: CONTACT_EMAIL,
        sameAs: [TELEGRAM_CHANNEL_URL],
    }
}

export const buildWebSiteSchema = (): JsonLdData => {
    return {
        '@context': SCHEMA_CONTEXT,
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        alternateName: ['Comedy Portal', 'КамедиПортал'],
        url: buildAbsoluteUrl('/'),
        description: SITE_DESCRIPTION,
        inLanguage: 'ru',
        publisher: { '@id': ORGANIZATION_ID },
    }
}

export const buildBreadcrumbSchema = (items: BreadcrumbItem[]): JsonLdData => {
    return {
        '@context': SCHEMA_CONTEXT,
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: SITE_NAME, path: '/' }, ...items].map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: buildAbsoluteUrl(item.path),
        })),
    }
}

// Section: Content

export const buildContentSchema = (content: IContent): JsonLdData => {
    const url = buildAbsoluteUrl(buildContentUrl(content.type, content.id))
    const creators = buildCreators(content.comedians, content.group)

    return compact({
        '@context': SCHEMA_CONTEXT,
        '@type': getContentSchemaType(content.type),
        '@id': url,
        url,
        name: content.name,
        description: content.metaInfo?.description,
        image: content.contentImages.map(image => image.url),
        genre: ['Комедия', getContentTypeLabel(content.type)],
        inLanguage: 'ru',
        datePublished: formatPartialDate(content.year, content.month),
        duration: content.duration ? formatIsoDuration(content.duration) : undefined,
        creator: creators,
        // Movie has no `creator` in Google's documentation: the comedians are its performers
        actor: content.group ? undefined : creators,
        sameAs: buildSameAs(content.metaInfo?.links),
        aggregateRating: buildAggregateRating(content.rating.avgRating, content.rating.reviewsCount),
    })
}

export const buildContentListSchema = (name: string, path: string, items: IContent[]): JsonLdData => {
    return {
        '@context': SCHEMA_CONTEXT,
        '@type': 'ItemList',
        name,
        url: buildAbsoluteUrl(path),
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: buildAbsoluteUrl(buildContentUrl(item.type, item.id)),
            name: item.name,
        })),
    }
}

export const buildContentBreadcrumbs = (content: IContent): BreadcrumbItem[] => {
    return [
        { name: 'Контент', path: '/content' },
        { name: getContentTypeLabel(content.type), path: buildContentTypeUrl(content.type) },
        { name: content.name, path: buildContentUrl(content.type, content.id) },
    ]
}

// Section: Authors

export const buildComedianSchema = (comedian: IComedian): JsonLdData => {
    const url = buildAbsoluteUrl(buildComedianUrl(comedian.slug))

    return compact({
        '@context': SCHEMA_CONTEXT,
        '@type': 'Person',
        '@id': url,
        url,
        name: `${comedian.name} ${comedian.surname}`,
        givenName: comedian.name,
        familyName: comedian.surname,
        jobTitle: 'Комик',
        description: comedian.metaInfo?.description,
        image: assetsUrlBuilder('comedians', `${comedian.slug}.jpg`),
        birthDate: comedian.birthDay ? comedian.birthDay.slice(0, 10) : undefined,
        memberOf: comedian.groups.map(group => buildGroupReference(group)),
        sameAs: buildSameAs(comedian.metaInfo?.links),
    })
}

export const buildGroupSchema = (group: IGroup): JsonLdData => {
    const url = buildAbsoluteUrl(buildGroupUrl(group.slug))

    return compact({
        '@context': SCHEMA_CONTEXT,
        '@type': 'PerformingGroup',
        '@id': url,
        url,
        name: group.name,
        description: group.metaInfo?.description,
        image: assetsUrlBuilder('groups', `${group.slug}.jpg`),
        member: group.comedians.map(comedian => buildComedianReference(comedian)),
        sameAs: buildSameAs(group.metaInfo?.links),
    })
}

// Section: Venues

export const buildVenueSchema = (venue: IVenue): JsonLdData => {
    const url = buildAbsoluteUrl(buildVenueUrl(venue.slug))
    const hasCoordinates = Number.isFinite(venue.lat) && Number.isFinite(venue.lng)

    return compact({
        '@context': SCHEMA_CONTEXT,
        '@type': 'EventVenue',
        '@id': url,
        url,
        name: venue.name,
        description: venue.description,
        // The same picture the venue page shows
        image: assetsUrlBuilder('venues', `${venue.slug}.jpg`),
        address: venue.address
            ? compact({
                  '@type': 'PostalAddress',
                  streetAddress: venue.address,
                  addressLocality: venue.city,
              })
            : undefined,
        geo: hasCoordinates ? { '@type': 'GeoCoordinates', latitude: venue.lat, longitude: venue.lng } : undefined,
        sameAs: buildSameAs(venue.metaInfo?.links),
    })
}

// Section: Blog

export const buildArticleSchema = (article: BlogArticle): JsonLdData => {
    const url = buildAbsoluteUrl(`/blog/${article.slug}`)

    return compact({
        '@context': SCHEMA_CONTEXT,
        '@type': 'BlogPosting',
        '@id': url,
        url,
        mainEntityOfPage: url,
        headline: article.metadata.title,
        description: article.metadata.description,
        image: buildAbsoluteUrl(article.preview.image),
        datePublished: article.date,
        inLanguage: 'ru',
        keywords: article.metadata.keywords?.join(', '),
        author: { '@id': ORGANIZATION_ID, '@type': 'Organization', name: SITE_NAME },
        publisher: { '@id': ORGANIZATION_ID },
    })
}

// Section: FAQ

export const buildFaqSchema = (items: { question: string; answer: string }[]): JsonLdData => {
    return {
        '@context': SCHEMA_CONTEXT,
        '@type': 'FAQPage',
        mainEntity: items.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    }
}

// Section: Private helpers

const getContentSchemaType = (type: ContentType | string): string => {
    switch (type.toLowerCase()) {
        case ContentType.SERIES:
            return 'TVSeries'
        case ContentType.PODCAST:
            return 'PodcastSeries'
        default:
            // Specials and shows are filmed performances: Movie supports ratings in rich results, VideoObject
            // would need an embedded video on the page
            return 'Movie'
    }
}

const buildAggregateRating = (avgRating: number, ratingCount: number): JsonLdData | undefined => {
    if (ratingCount <= 0 || avgRating <= 0) {
        return undefined
    }

    return {
        '@type': 'AggregateRating',
        ratingValue: Math.round(avgRating * 10) / 10,
        ratingCount,
        bestRating: 10,
        worstRating: 1,
    }
}

const buildCreators = (comedians: IComedianBaseData[], group: IGroupBaseData | null): JsonLdData[] => {
    if (group) {
        return [buildGroupReference(group)]
    }

    return comedians.map(comedian => buildComedianReference(comedian))
}

const buildComedianReference = (comedian: Pick<IComedianBaseData, 'name' | 'surname' | 'slug'>): JsonLdData => {
    const url = buildAbsoluteUrl(buildComedianUrl(comedian.slug))

    return { '@type': 'Person', '@id': url, name: `${comedian.name} ${comedian.surname}`, url }
}

const buildGroupReference = (group: IGroupBaseData): JsonLdData => {
    const url = buildAbsoluteUrl(buildGroupUrl(group.slug))

    return { '@type': 'PerformingGroup', '@id': url, name: group.name, url }
}

const buildSameAs = (links: ILink[] | undefined): string[] => {
    return (links ?? []).map(link => getPlatformUrl(link)?.href).filter((href): href is string => Boolean(href))
}

// 2025, 3 -> "2025-03"; ISO 8601 allows a date without the day
const formatPartialDate = (year: number, month: number | null): string => {
    return month ? `${year}-${String(month).padStart(2, '0')}` : String(year)
}

// 95 minutes -> "PT1H35M"
const formatIsoDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const restMinutes = minutes % 60

    return `PT${hours > 0 ? `${hours}H` : ''}${restMinutes > 0 || hours === 0 ? `${restMinutes}M` : ''}`
}

// Drops empty values: Google reports `null`, `""` and `[]` as invalid fields
const compact = (data: JsonLdData): JsonLdData => {
    return Object.fromEntries(
        Object.entries(data).filter(([, value]) => {
            if (value === null || value === undefined || value === '') {
                return false
            }

            return !Array.isArray(value) || value.length > 0
        }),
    )
}
