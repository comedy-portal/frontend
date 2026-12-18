import { ListControlsSkeleton } from '@/components/features/common/list-controls-skeleton'

import { UserReviewsFeedSkeleton } from './components/user-reviews-feed-skeleton'

export const UserReviewsSkeleton = () => {
    return (
        <div className="space-y-6">
            <ListControlsSkeleton />
            <UserReviewsFeedSkeleton />
        </div>
    )
}
