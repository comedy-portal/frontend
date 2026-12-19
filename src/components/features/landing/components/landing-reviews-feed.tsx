'use client'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { HorizontalScroller } from '@/components/ui/horizontal-scroller'
import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'
import { ReviewSortBy } from '@/utils/redux/services/reviews/reviews.types'

import { LandingReviewsFeedItem } from './landing-reviews-feed-item'
import { LandingReviewsFeedSkeleton } from './landing-reviews-feed-skeleton'

export const LandingReviewsFeed = () => {
    const { data, isSuccess, isError } = reviewsAPI.useGetReviewsInfiniteQuery({
        sort_by: ReviewSortBy.DATE,
        order: Order.DESC,
        with_text: true,
        take: LANDING_FEED_SIZE,
    })

    if (isError) {
        return <CommonError />
    }

    const items = data?.pages[0]?.items

    if (!isSuccess || !items) {
        return <LandingReviewsFeedSkeleton />
    }

    if (items.length === 0) {
        return <EmptyMessage>Рецензий пока нет. Станьте первым, кто поделится впечатлениями.</EmptyMessage>
    }

    return (
        <HorizontalScroller className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-x-auto sm:auto-cols-[340px]">
            {items.map(review => (
                <LandingReviewsFeedItem key={`landing-reviews-feed-item-${review.id}`} review={review} />
            ))}
        </HorizontalScroller>
    )
}
