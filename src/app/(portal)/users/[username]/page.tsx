import type { Metadata } from 'next'

import { UserReviews } from '@/components/features/user/user-reviews/user-reviews'
import { getSettings } from '@/services/settings/settings'
import { getUserByUsername } from '@/services/users/users'
import { createMetadata } from '@/utils/helpers/metadata'
import { pluralizeRu } from '@/utils/helpers/plural'
import { buildUserUrl } from '@/utils/helpers/urls'
import { getUserDisplayName } from '@/utils/helpers/users'
import { withAuth } from '@/utils/supertokens/with-auth'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params
    const user = await getUserByUsername(params.username)

    return createMetadata({
        title: `Оценки и рецензии пользователя ${getUserDisplayName(user)}`,
        description: `У ${getUserDisplayName(user)} на Камеди Портал ${user._count.reviews} ${pluralizeRu(user._count.reviews, ['оценка', 'оценки', 'оценок'])} и ${user._count.textReviewsCount} ${pluralizeRu(user._count.textReviewsCount, ['рецензия', 'рецензии', 'рецензий'])} на стендап-спешлы и комедийные шоу.`,
        path: buildUserUrl(user.username),
        type: 'profile',
        noindex: user._count.reviews === 0,
    })
}

export default async function UserReviewsPage(props: { params: Params }) {
    const params = await props.params
    const [user, settings] = await Promise.all([getUserByUsername(params.username), getSettings()])

    return withAuth({
        render: ({ userId, isAuth }) => (
            <UserReviews userId={user.id} activeUserId={userId} currentYear={settings.currentYear} isAuth={isAuth} />
        ),
    })
}
