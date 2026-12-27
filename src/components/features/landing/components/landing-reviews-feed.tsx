'use client'

import Link from 'next/link'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { HorizontalScroller } from '@/components/ui/horizontal-scroller'
import { reviewsAPI } from '@/redux/services/reviews/reviews.api'
import { ReviewSortBy } from '@/redux/services/reviews/reviews.types'
import { LANDING_FEED_SIZE } from '@/utils/constants'
import { Order } from '@/utils/enums/common'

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
        return (
            <EmptyMessage>
                Рецензий пока нет.
                <br />
                Выберите выступление на&nbsp;
                <Link href="/content" className="link">
                    странице контента
                </Link>{' '}
                и&nbsp;напишите первую.
            </EmptyMessage>
        )
    }

    return (
        <HorizontalScroller className="grid auto-cols-75 grid-flow-col gap-3 overflow-x-auto sm:auto-cols-85">
            {items.map(review => (
                <LandingReviewsFeedItem key={`landing-reviews-feed-item-${review.id}`} review={review} />
            ))}
        </HorizontalScroller>
    )
}
