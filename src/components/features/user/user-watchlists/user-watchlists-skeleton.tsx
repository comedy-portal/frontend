import { ListControlsSkeleton } from '@/components/features/common/list-controls-skeleton'

import { UserWatchlistsFeedSkeleton } from './components/user-watchlists-feed-skeleton'

export const UserWatchlistsSkeleton = () => {
    return (
        <div className="space-y-6">
            <ListControlsSkeleton hasRandomPick />
            <UserWatchlistsFeedSkeleton />
        </div>
    )
}
