import type { MetadataRoute } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN as string

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/auth/', '/me', '/content/submit', '/static-test'],
        },
        sitemap: [`${SITE_URL}/sitemap.xml`, `${process.env.NEXT_PUBLIC_API_DOMAIN}/public/sitemap.xml`],
    }
}
