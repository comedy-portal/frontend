import type { Metadata } from 'next'

import { UserReviews } from '@/components/features/user/user-reviews/user-reviews'
import { getSettings } from '@/services/settings/settings'
import { getUserData } from '@/services/user/user'
import { getUserByName } from '@/services/users/users'
import { createMetadata } from '@/utils/helpers/metadata'
import { pluralizeRu } from '@/utils/helpers/plural'
import { buildUserUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const user = await getUserByName(params.username)

    return createMetadata({
        title: `Оценки и рецензии пользователя ${user.username}`,
        description: `У ${user.username} на Камеди Портале ${user._count.reviews} ${pluralizeRu(user._count.reviews, ['оценка', 'оценки', 'оценок'])} и ${user._count.textReviewsCount} ${pluralizeRu(user._count.textReviewsCount, ['рецензия', 'рецензии', 'рецензий'])} на стендап-спешлы и комедийные шоу.`,
        path: buildUserUrl(user.username),
        type: 'profile',
        // A profile without a single review has nothing to show in search
        noindex: user._count.reviews === 0,
    })
}

export default async function UserReviewsPage(props: { params: Params }) {
    const params = await props.params
    const [user, settings] = await Promise.all([getUserByName(params.username), getSettings()])

    return withAuth({
        getAuthData: async () => {
            const userData = await getUserData()
            return userData ? { activeUserId: userData.id } : null
        },
        render: ({ isAuth, data }) => (
            <UserReviews
                userId={user.id}
                activeUserId={data?.activeUserId ?? null}
                currentYear={settings.currentYear}
                isAuth={isAuth}
            />
        ),
    })
}
