import type { Metadata } from 'next'

import { UserWatchlists } from '@/components/features/user/user-watchlists/user-watchlists'
import { getSettings } from '@/services/settings/settings'
import { getUserByUsername } from '@/services/users/users'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildUserWatchlistsUrl } from '@/utils/helpers/urls'
import { getUserDisplayName } from '@/utils/helpers/users'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const user = await getUserByUsername(params.username)

    return createMetadata({
        title: `Избранное пользователя ${getUserDisplayName(user)}`,
        description: `Стендап-спешлы и шоу, которые ${getUserDisplayName(user)} сохранил в избранное на Камеди Портал.`,
        path: buildUserWatchlistsUrl(user.username),
        type: 'profile',
        noindex: true,
    })
}

export default async function UserWatchListsPage(props: { params: Params }) {
    const params = await props.params
    const [user, settings] = await Promise.all([getUserByUsername(params.username), getSettings()])

    return withAuth({
        render: ({ userId, isAuth }) => (
            <UserWatchlists
                username={params.username}
                userId={user.id}
                activeUserId={userId}
                currentYear={settings.currentYear}
                isAuth={isAuth}
            />
        ),
    })
}
