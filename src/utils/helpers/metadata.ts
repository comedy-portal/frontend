import type { Metadata } from 'next'

import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_LOCALE, SITE_NAME } from '@/utils/constants'

type MetadataType = 'website' | 'article' | 'profile' | 'video.movie'

type CreateMetadataProps = {
    title?: string
    description?: string
    path: string
    image?: string
    type?: MetadataType
    keywords?: string[]
    publishedTime?: string
    authors?: { name: string; url?: string }[]
    noindex?: boolean
}

// Size of the default share image; other images keep their own size
const DEFAULT_OG_IMAGE_WIDTH = 1200
const DEFAULT_OG_IMAGE_HEIGHT = 630

// Every indexable page passes its own `path`: a page without a canonical would inherit the parent's one
export const createMetadata = ({
    title,
    description = SITE_DESCRIPTION,
    path,
    image = DEFAULT_OG_IMAGE,
    type = 'website',
    keywords,
    publishedTime,
    authors,
    noindex = false,
}: CreateMetadataProps): Metadata => {
    const imageAlt = title ?? SITE_NAME
    const ogImage =
        image === DEFAULT_OG_IMAGE
            ? { url: image, width: DEFAULT_OG_IMAGE_WIDTH, height: DEFAULT_OG_IMAGE_HEIGHT, alt: imageAlt }
            : { url: image, alt: imageAlt }

    return {
        title,
        description,
        keywords,
        authors,
        alternates: {
            canonical: path,
        },
        // Indexable pages keep the defaults from the root layout
        ...(noindex ? { robots: { index: false, follow: true } } : {}),
        openGraph: {
            type,
            url: path,
            title: title ?? SITE_NAME,
            description,
            siteName: SITE_NAME,
            locale: SITE_LOCALE,
            images: [ogImage],
            ...(type === 'article' && publishedTime ? { publishedTime } : {}),
        },
        twitter: {
            card: 'summary_large_image',
            title: title ?? SITE_NAME,
            description,
            images: [image],
        },
    }
}

// Agents are marked with " *" in the UI; titles and descriptions drop the mark
export const stripAgentMark = (name: string): string => {
    return name.replace(/\u00A0\*$/, '')
}
