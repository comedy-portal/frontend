import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getUserByName } from '@/services/users/users'
import { buildUserNav } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export default async function UsersLayout(props: { children: React.ReactNode; params: Params }) {
    const params = await props.params
    const user = await getUserByName(params.username)

    return withAuth({
        render: ({ userId }) => (
            <Layout
                title="Профиль"
                size="sm"
                nav={buildUserNav(params.username, userId === user.id)}
                sidebar={{
                    component: <UserSidebar initialData={user} />,
                    shouldShowOnMobile: true,
                }}
            >
                {props.children}
            </Layout>
        ),
    })
}
