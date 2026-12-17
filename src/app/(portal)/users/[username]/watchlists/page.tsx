import type { Metadata } from 'next'

import { UserWatchlists } from '@/components/features/user/user-watchlists/user-watchlists'
import { getSettings } from '@/services/settings/settings'
import { getUserByName } from '@/services/users/users'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildUserUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const user = await getUserByName(params.username)

    // A personal list repeats content pages, so it is kept out of the index
    return createMetadata({
        title: `Избранное пользователя ${user.username}`,
        description: `Стендап-спешлы и шоу, которые ${user.username} сохранил в избранное на Камеди Портале.`,
        path: `${buildUserUrl(user.username)}/watchlists`,
        type: 'profile',
        noindex: true,
    })
}

export default async function UserWatchListsPage(props: { params: Params }) {
    const params = await props.params
    const settings = await getSettings()

    return withAuth({
        render: ({ isAuth }) => (
            <UserWatchlists username={params.username} currentYear={settings.currentYear} isAuth={isAuth} />
        ),
    })
}
