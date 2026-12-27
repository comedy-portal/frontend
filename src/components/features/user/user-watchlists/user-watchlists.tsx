import { Suspense } from 'react'

import { UserWatchlistsControls } from './components/user-watchlists-controls/user-watchlists-controls'
import { UserWatchlistsFeed } from './components/user-watchlists-feed'
import { UserWatchlistsSkeleton } from './user-watchlists-skeleton'

type UserWatchlistsProps = {
    username: string
    userId: number
    activeUserId: number | null
    currentYear: number
    isAuth: boolean
}

export const UserWatchlists = ({ username, userId, activeUserId, currentYear, isAuth }: UserWatchlistsProps) => {
    return (
        <Suspense fallback={<UserWatchlistsSkeleton />}>
            <div className="space-y-6">
                <UserWatchlistsControls username={username} currentYear={currentYear} isAuth={isAuth} />
                <UserWatchlistsFeed username={username} userId={userId} activeUserId={activeUserId} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
