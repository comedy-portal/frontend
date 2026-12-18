import type { MetadataRoute } from 'next'

import { API_DOMAIN, WEBSITE_DOMAIN } from '@/utils/constants'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/auth/', '/me', '/content/submit', '/static-test'],
        },
        sitemap: [`${WEBSITE_DOMAIN}/sitemap.xml`, `${API_DOMAIN}/public/sitemap.xml`],
    }
}
