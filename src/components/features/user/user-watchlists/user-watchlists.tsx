import { Suspense } from 'react'

import { UserWatchlistsControls } from './components/user-watchlists-controls/user-watchlists-controls'
import { UserWatchlistsFeed } from './components/user-watchlists-feed'
import { UserWatchlistsFeedSkeleton } from './components/user-watchlists-feed-skeleton'

type UserWatchlistsProps = {
    username: string
    currentYear: number
    isAuth: boolean
}

// The filters live in the search params, which are read inside a Suspense boundary
export const UserWatchlists = ({ username, currentYear, isAuth }: UserWatchlistsProps) => {
    return (
        <Suspense fallback={<UserWatchlistsFeedSkeleton />}>
            <div className="space-y-6">
                <UserWatchlistsControls currentYear={currentYear} />
                <UserWatchlistsFeed username={username} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
