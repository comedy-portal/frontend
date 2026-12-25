'use client'

import classNames from 'classnames'
import { CircleUserIcon } from 'lucide-react'

import { Share } from '@/components/features/common/share'
import { RatingHistogram } from '@/components/ui/rating-histogram'
import { MAX_RATING } from '@/utils/constants'
import { formatRegistrationDuration } from '@/utils/helpers/registration-date-format'
import { buildAbsoluteUrl, buildUserUrl } from '@/utils/helpers/urls'
import { usersAPI } from '@/utils/redux/services/users/users.api'
import { UserEntity } from '@/utils/types/user'

import { UserSidebarAbout } from './components/user-sidebar-about'
import { UserSidebarReviewsWithTypes } from './components/user-sidebar-reviews-with-types'
import { UserSidebarSocial } from './components/user-sidebar-social'
import { UserSidebarStatRow } from './components/user-sidebar-stat-row'

type UserSidebarProps = {
    initialData: UserEntity
}

// The layout stays mounted while the profile tabs change, so the stats refresh on their own:
// after the viewer's reviews and watchlist change and when the browser tab gets focus again
export const UserSidebar = ({ initialData }: UserSidebarProps) => {
    const { data: queryData } = usersAPI.useGetUserByNameQuery(initialData.username, {
        refetchOnMountOrArgChange: true,
        refetchOnFocus: true,
    })

    const { username, about, social, daysSinceRegistration, _count: counts } = queryData ?? initialData
    const ratings = Array.from({ length: MAX_RATING }, (_, index) => counts.reviewsByMark[index + 1] ?? 0)
    const hasDetails = Boolean(about) || counts.reviews > 0 || Object.values(social).some(Boolean)

    return (
        <div
            className={classNames(
                'grid grid-cols-1 gap-12',
                hasDetails ? 'sm:grid-cols-2 sm:items-start lg:grid-cols-1' : null,
            )}
        >
            <div className="relative space-y-6 rounded-2xl bg-white px-6 py-12 xl:px-12">
                <div className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 rounded-full bg-gray-100" />

                <div className="absolute top-6 right-6 flex">
                    <Share title={username} url={buildAbsoluteUrl(buildUserUrl(username))} />
                </div>

                <div className="flex flex-col items-center space-y-4">
                    <CircleUserIcon size={100} />
                    <div className="text-center">
                        <div className="text-2xl font-semibold">{username}</div>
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

            {/* The same spacing and headings as the sidebar of a comedian or a group; tablets show it next to the card */}
            {hasDetails ? (
                <div className="flex min-w-0 flex-col gap-y-6">
                    {about ? <UserSidebarAbout about={about} /> : null}
                    {counts.reviews > 0 ? <RatingHistogram ratings={ratings} /> : null}
                    <UserSidebarSocial social={social} />
                </div>
            ) : null}
        </div>
    )
}
