import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getUserByName } from '@/services/users/users'
import { buildUserUrl } from '@/utils/helpers/urls'

type Params = Promise<{ username: string }>

export default async function UsersLayout(props: { children: React.ReactNode; params: Params }) {
    const params = await props.params
    const user = await getUserByName(params.username)

    return (
        <Layout
            title="Профиль"
            size="sm"
            nav={[
                { label: 'Оценки', href: buildUserUrl(params.username) },
                { label: 'Избранное', href: `${buildUserUrl(params.username)}/watchlists` },
            ]}
            sidebar={{
                component: (
                    <UserSidebar
                        username={user.username}
                        daysSinceRegistration={user.daysSinceRegistration}
                        counts={user._count}
                    />
                ),
                showOnMobile: true,
            }}
        >
            {props.children}
        </Layout>
    )
}
