import type { Metadata } from 'next'

import { ComediansGroups } from '@/components/features/comedians/comedians-groups/comedians-groups'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'Группы комиков',
    description: 'Комедийные объединения, дуэты и команды стендап-комиков. Узнайте, какие группы создают лучшие шоу и спешлы на Камеди Портал.',
    path: '/comedians/groups',
    keywords: [
        'группы комиков',
        'комедийные команды',
        'стендап дуэты',
        'комедийные объединения',
        'командные шоу',
        'стендап коллективы',
        'юмор',
        'Камеди Портал',
    ],
})

export default async function ComediansGroupsPage() {
    return withAuth({ render: ({ isAuth }) => <ComediansGroups isAuth={isAuth} /> })
}
