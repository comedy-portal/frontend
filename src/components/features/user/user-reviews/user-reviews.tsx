import { Suspense } from 'react'

import { UserReviewsControls } from './components/user-reviews-controls/user-reviews-controls'
import { UserReviewsFeed } from './components/user-reviews-feed'
import { UserReviewsFeedSkeleton } from './components/user-reviews-feed-skeleton'

type UserReviewsProps = {
    userId: number
    activeUserId: number | null
    currentYear: number
    isAuth: boolean
}

// The filters live in the search params, which are read inside a Suspense boundary
export const UserReviews = ({ userId, activeUserId, currentYear, isAuth }: UserReviewsProps) => {
    return (
        <Suspense fallback={<UserReviewsFeedSkeleton />}>
            <div className="space-y-6">
                <UserReviewsControls currentYear={currentYear} />
                <UserReviewsFeed userId={userId} activeUserId={activeUserId} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
