import type { Metadata } from 'next'

import { Notifications } from '@/components/features/me/notifications/notifications'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

export const metadata: Metadata = createMetadata({
    title: 'Уведомления',
    description: 'Смотрите последние уведомления о новых спешлах, шоу и активности на Камеди Портал.',
    path: '/me/subscriptions/notifications',
    noindex: true,
})

export default function NotificationsPage() {
    return withAuth({
        onUnauth: 'notFound',
        render: () => <Notifications />,
    })
}
