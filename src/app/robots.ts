import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN as string

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            // Personal and service pages; they are also marked noindex or answer 404 without a session
            disallow: ['/api/', '/auth/', '/me', '/content/submit', '/static-test'],
        },
        sitemap: [
            `${SITE_URL}/sitemap.xml`,
            // Comedians, groups, content and venues, generated daily by the backend
            `${process.env.NEXT_PUBLIC_API_DOMAIN}/public/sitemap.xml`,
        ],
    }
}
