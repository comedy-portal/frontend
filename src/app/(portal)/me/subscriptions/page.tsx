import type { Metadata } from 'next'

import { Subscriptions } from '@/components/features/me/subscriptions/subscriptions'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

export const metadata: Metadata = createMetadata({
    title: 'Подписки',
    description: 'Управляйте подписками на любимых комиков и группы на Камеди Портал.',
    path: '/me/subscriptions',
    noindex: true,
})

export default function SubscriptionsPage() {
    return withAuth({
        onUnauth: 'notFound',
        render: () => <Subscriptions />,
    })
}
