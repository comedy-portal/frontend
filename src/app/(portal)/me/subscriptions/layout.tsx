import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getCurrentUserProfile } from '@/services/user/user'
import { SUBSCRIPTIONS_NAV } from '@/utils/dict/subscriptions-nav'
import { withAuth } from '@/utils/supertokens/with-auth'

export default function SubscriptionsLayout(props: { children: React.ReactNode }) {
    return withAuth({
        onUnauth: 'notFound',
        getAuthData: getCurrentUserProfile,
        render: ({ data }) => (
            <Layout
                title="Подписки"
                size="sm"
                nav={SUBSCRIPTIONS_NAV}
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
