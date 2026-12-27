import type { Metadata } from 'next'

import { Layout } from '@/components/features/layout/layout/layout'
import { createMetadata } from '@/utils/helpers/metadata'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'О проекте. Каталог русскоязычного стендапа и комедийных шоу',
    description: 'Камеди Портал это каталог стендапа и комедийных шоу на русском языке. Рейтинги и рецензии зрителей, топы лучших концертов, страницы комиков и видео, которые можно смотреть онлайн.',
    path: '/about',
    keywords: [
        'Камеди Портал',
        'ComedyPortal',
        'о проекте Камеди Портал',
        'каталог стендапа',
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
