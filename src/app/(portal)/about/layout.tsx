import type { Metadata } from 'next'

import { Layout } from '@/components/features/layout/layout/layout'
import { createMetadata } from '@/utils/helpers/metadata'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'О проекте. Стендап и комедийные шоу на русском языке',
    description: 'На Камеди Портал собраны стендап и комедийные шоу на русском языке. Рейтинги и рецензии зрителей, топы лучших концертов, страницы комиков и видео, которые можно смотреть онлайн.',
    path: '/about',
    keywords: [
        'Камеди Портал',
        'ComedyPortal',
        'о проекте Камеди Портал',
        'стендап на русском языке',
        'русскоязычный стендап',
        'комедийные шоу',
        'смотреть стендап онлайн',
        'рейтинг стендапа',
        'рецензии на стендап',
        'топ стендап концертов',
    ],
})

export default function AboutLayout(props: { children: React.ReactNode }) {
    return (
        <Layout title="О проекте" size="sm">
            {props.children}
        </Layout>
    )
}
