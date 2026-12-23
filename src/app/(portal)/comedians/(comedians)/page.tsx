import type { Metadata } from 'next'

import { Comedians } from '@/components/features/comedians/comedians/comedians'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'Комики',
    description: 'Все стендап-комики на Камеди Портал. Биографии, лучшие спешлы, шоу, рейтинги и подписки на любимых комиков.',
    path: '/comedians',
    keywords: [
        'стендап комики',
        'русские комики',
        'стендап артисты',
        'биографии комиков',
        'лучшие комики',
        'комики России',
        'стендап',
        'юмор',
        'Камеди Портал',
    ],
})

export default async function ComediansPage() {
    return withAuth({ render: ({ isAuth }) => <Comedians isAuth={isAuth} /> })
}
