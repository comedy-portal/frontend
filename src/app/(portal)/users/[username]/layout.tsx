import { Layout } from '@/components/features/layout/layout/layout'
import { UserSidebar } from '@/components/features/user/components/sidebar/user-sidebar'
import { getUserByName } from '@/services/users/users'
import { buildUserNav } from '@/utils/helpers/urls'

type Params = Promise<{ username: string }>

export default async function UsersLayout(props: { children: React.ReactNode; params: Params }) {
    const params = await props.params
    const user = await getUserByName(params.username)

    return (
        <Layout
            title="Профиль"
            size="sm"
            nav={buildUserNav(params.username)}
            sidebar={{
                component: <UserSidebar initialData={user} />,
                showOnMobile: true,
            }}
        >
            {props.children}
        </Layout>
    )
}
