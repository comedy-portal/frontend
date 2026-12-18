import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getUserData } from '@/services/user/user'
import { getUserByName } from '@/services/users/users'
import { buildUserNav } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export default async function UsersLayout(props: { children: React.ReactNode; params: Params }) {
    const params = await props.params
    const user = await getUserByName(params.username)

    return withAuth({
        getAuthData: getUserData,
        render: ({ data }) => (
            <Layout
                title="Профиль"
                size="sm"
                nav={buildUserNav(params.username, data?.id === user.id)}
                sidebar={{
                    component: <UserSidebar initialData={user} />,
                    showOnMobile: true,
                }}
            >
                {props.children}
            </Layout>
        ),
    })
}
