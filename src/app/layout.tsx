import classNames from 'classnames'
import type { Metadata, Viewport } from 'next'

import { GoogleAnalytics } from '@next/third-parties/google'
import { Roboto } from 'next/font/google'

import { YandexMetrika } from '@/components/features/common/yandex-metrika'
import { TailwindIndicator } from '@/components/ui/tailwind-indicator'
import { getSettings } from '@/services/settings/settings'
import { GA_MEASUREMENT_ID, SITE_DESCRIPTION, SITE_LOCALE, SITE_NAME, WEBSITE_DOMAIN } from '@/utils/constants'

import './globals.css'

import { Providers } from './providers'

const roboto = Roboto({
    subsets: ['latin', 'cyrillic'],
})

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
}

// Defaults only: canonical and og:url are set per page, a value here would be inherited by every page
export const metadata: Metadata = {
    metadataBase: new URL(WEBSITE_DOMAIN),
    title: {
        default: SITE_NAME,
        template: `%s — ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    category: 'entertainment',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
        },
    },
    openGraph: {
        siteName: SITE_NAME,
        locale: SITE_LOCALE,
        type: 'website',
    },
    appleWebApp: {
        capable: true,
        title: SITE_NAME,
        statusBarStyle: 'default',
    },
    formatDetection: {
        telephone: false,
    },
    verification: {
        yandex: '6efc8405e6c8df86',
        other: {
            'verify-admitad': '42d1abdfa5',
        },
    },
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const settings = await getSettings()

    return (
        <html lang="ru" className={classNames('h-full', roboto.className)}>
            <body className="h-full antialiased">
                <Providers settings={settings}>{children}</Providers>
                <TailwindIndicator />
                {GA_MEASUREMENT_ID ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
                <YandexMetrika />
            </body>
        </html>
    )
}
