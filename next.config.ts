import type { NextConfig } from 'next'
import withPWA from 'next-pwa'

// Other sites cannot show the pages in a frame. Yandex Metrika can: its click maps and Webvisor need it
const CONTENT_SECURITY_POLICY = [
    "frame-ancestors 'self' https://metrika.yandex.ru https://metrika.yandex.com https://metrica.yandex.ru https://metrica.yandex.com",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
].join('; ')

const nextConfig: NextConfig = {
    poweredByHeader: false,
    headers: async () => [
        {
            source: '/:path*',
            headers: [
                { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
                { key: 'X-Content-Type-Options', value: 'nosniff' },
            ],
        },
    ],
    images: {
        unoptimized: true,
        remotePatterns: [
            { protocol: 'https', hostname: 'img.youtube.com' },
            { protocol: 'https', hostname: 'assets.comedyportal.me' },
        ],
    },
}

export default withPWA({
    dest: 'public',
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === 'development',
})(nextConfig)
