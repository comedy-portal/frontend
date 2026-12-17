import { CircleUserIcon } from 'lucide-react'

import { Share } from '@/components/features/common/share'
import { RatingHistogram } from '@/components/ui/rating-histogram'
import { MAX_RATING } from '@/utils/constants'
import { formatRegistrationDuration } from '@/utils/helpers/registration-date-format'
import { buildAbsoluteUrl, buildUserUrl } from '@/utils/helpers/urls'
import { UserEntity } from '@/utils/types/user'

import { UserSidebarReviewsWithTypes } from './components/user-sidebar-reviews-with-types'
import { UserSidebarStatRow } from './components/user-sidebar-stat-row'

type UserSidebarProps = {
    username: string
    daysSinceRegistration: number
    counts: UserEntity['_count']
}

export const UserSidebar = ({ username, daysSinceRegistration, counts }: UserSidebarProps) => {
    const ratings = Array.from({ length: MAX_RATING }, (_, index) => counts.reviewsByMark[index + 1] ?? 0)

    return (
        <div className="flex flex-col gap-y-6">
            <div className="relative space-y-6 rounded-2xl bg-white p-12">
                <div className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 rounded-full bg-gray-100" />

                <div className="flex flex-col items-center space-y-4">
                    <CircleUserIcon size={100} />
                    <div className="text-center">
                        <div className="text-2xl font-bold">{username}</div>
                        <div>На сайте {formatRegistrationDuration(daysSinceRegistration)}</div>
                    </div>
                </div>

                <hr className="border-dashed border-gray-300" />

                <ul className="flex flex-col gap-y-3">
                    <UserSidebarReviewsWithTypes total={counts.reviews} reviewsByType={counts.reviewsByType} />
                    <UserSidebarStatRow label="Написано рецензий" value={counts.textReviewsCount} />
                    <UserSidebarStatRow label="Добавлено в избранное" value={counts.watchlists} />
                </ul>

                <div className="absolute -bottom-6 left-1/2 size-12 -translate-x-1/2 rounded-full bg-gray-100" />
            </div>

            {counts.reviews > 0 ? <RatingHistogram ratings={ratings} /> : null}
            <Share title={username} url={buildAbsoluteUrl(buildUserUrl(username))} />
        </div>
    )
}
