import type { MetadataRoute } from 'next'

import { SITE_NAME } from '@/utils/constants'

// Sizes must match the files: browsers skip a screenshot with a wrong size
const DESKTOP_SCREENSHOTS = [
    { name: 'content-many', sizes: '1280x1231' },
    { name: 'top', sizes: '1280x1231' },
    { name: 'review', sizes: '1280x1231' },
    { name: 'reviews', sizes: '1280x1231' },
    { name: 'watchlists', sizes: '1280x1231' },
    { name: 'subscriptions', sizes: '1280x1231' },
    { name: 'content-submit', sizes: '2560x2462' },
]

const MOBILE_SCREENSHOTS = ['content-many', 'top', 'review', 'reviews', 'watchlists', 'subscriptions', 'content-submit']

export default function manifest(): MetadataRoute.Manifest {
    return {
        id: '/',
        name: SITE_NAME,
        short_name: SITE_NAME,
        lang: 'ru',
        description: 'Камеди Портал – Лучшие стендапы и популярные шоу!',

        start_url: '/',
        scope: '/',

        display: 'standalone',
        display_override: ['window-controls-overlay', 'standalone', 'fullscreen'],
        orientation: 'portrait',

        background_color: '#030712',
        theme_color: '#030712',

        categories: ['entertainment', 'video'],

        icons: [
            {
                src: '/icons/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icons/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
            {
                src: '/icons/icon-512-maskable.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],

        screenshots: [
            ...DESKTOP_SCREENSHOTS.map(({ name, sizes }) => ({
                src: `/images/screenshots/desktop/${name}.jpg`,
                sizes,
                type: 'image/jpeg',
                form_factor: 'wide' as const,
            })),
            ...MOBILE_SCREENSHOTS.map(name => ({
                src: `/images/screenshots/mobile/${name}.png`,
                sizes: '800x1576',
                type: 'image/png',
                form_factor: 'narrow' as const,
            })),
        ],

        protocol_handlers: [
            {
                protocol: 'web+comedyportal',
                url: '/?link=%s',
            },
        ],
    }
}
