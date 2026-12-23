import { Suspense } from 'react'

import { UserWatchlistsControls } from './components/user-watchlists-controls/user-watchlists-controls'
import { UserWatchlistsFeed } from './components/user-watchlists-feed'
import { UserWatchlistsSkeleton } from './user-watchlists-skeleton'

type UserWatchlistsProps = {
    username: string
    currentYear: number
    isAuth: boolean
}

export const UserWatchlists = ({ username, currentYear, isAuth }: UserWatchlistsProps) => {
    return (
        <Suspense fallback={<UserWatchlistsSkeleton />}>
            <div className="space-y-6">
                <UserWatchlistsControls username={username} currentYear={currentYear} />
                <UserWatchlistsFeed username={username} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
