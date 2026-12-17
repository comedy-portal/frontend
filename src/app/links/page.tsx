import type { Metadata } from 'next'

import Link from 'next/link'

import { createMetadata } from '@/utils/helpers/metadata'

export const metadata: Metadata = createMetadata({
    title: 'Внешние ссылки',
    path: '/links',
    noindex: true,
})

export default function LinksPage() {
    return (
        <ul className="p-8">
            <li>
                <Link href="https://www.imdb.com/title/tt39319619" className="link">
                    Andrey Ayrapetov: Zapros na iskrennost
                </Link>
            </li>
            <li>
                <Link href="https://www.imdb.com/title/tt39319650/" className="link">
                    Andrey Ayrapetov: Schastlivyy chelovek
                </Link>
            </li>
        </ul>
    )
}
