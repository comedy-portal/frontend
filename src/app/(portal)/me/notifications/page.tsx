import type { Metadata } from 'next'

import { Layout } from '@/components/features/layout/layout/layout'
import { Notifications } from '@/components/features/me/notifications/notifications'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getCurrentUserProfile } from '@/services/user/user'
import { createMetadata } from '@/utils/helpers/metadata'
import { NOTIFICATIONS_URL } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

import NotificationsLoading from './loading'

export const metadata: Metadata = createMetadata({
    title: 'Уведомления',
    description: 'Смотрите последние уведомления о новых спешлах, шоу и активности на Камеди Портал.',
    path: NOTIFICATIONS_URL,
    noindex: true,
})

export default function NotificationsPage() {
    return withAuth({
        onUnauth: 'notFound',
        skeleton: <NotificationsLoading />,
        getAuthData: getCurrentUserProfile,
        render: ({ data }) => (
            <Layout
                title="Уведомления"
                size="sm"
                sidebar={{
                    component: data ? <UserSidebar initialData={data} isOwner /> : null,
                    shouldShowOnMobile: false,
                }}
            >
                <Notifications />
            </Layout>
        ),
    })
}
