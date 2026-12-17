import type { Metadata } from 'next'

import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getCurrentUserProfile } from '@/services/user/user'
import { createMetadata } from '@/utils/helpers/metadata'
import { withAuth } from '@/utils/supertokens/with-auth'

export const metadata: Metadata = createMetadata({
    title: 'Настройки',
    description: 'Настройки вашего профиля и персональных данных на Камеди Портал.',
    path: '/me/settings',
    noindex: true,
})

export default function SettingsLayout(props: { children: React.ReactNode }) {
    return withAuth({
        onUnauth: 'notFound',
        getAuthData: getCurrentUserProfile,
        render: ({ data }) => (
            <Layout
                title="Настройки"
                size="sm"
                sidebar={{
                    component: data ? (
                        <UserSidebar
                            username={data.username}
                            daysSinceRegistration={data.daysSinceRegistration}
                            counts={data._count}
                        />
                    ) : null,
                    showOnMobile: false,
                }}
            >
                {props.children}
            </Layout>
        ),
    })
}
