'use client'

import { useState } from 'react'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { ReviewsUrlSortBy, getReviewsSortParams } from '@/utils/filters/reviews-filters'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

import { ContentReviewsFeedItem } from './content-reviews-feed-item'
import { ContentReviewsFeedSkeleton } from './content-reviews-feed-skeleton'
import { ContentReviewsFeedSort } from './content-reviews-feed-sort'

type ContentReviewsFeedProps = {
    contentId: number
    activeUserId: number | null
    isAuth: boolean
}

export const ContentReviewsFeed = ({ contentId, activeUserId, isAuth }: ContentReviewsFeedProps) => {
    const [sort, setSort] = useState(ReviewsUrlSortBy.DATE_DESC)
    const [cursor, setCursor] = useState<number>()

    const { sortBy, order } = getReviewsSortParams(sort)

    const { data, isFetching, isSuccess, isError } = reviewsAPI.useGetReviewsByContentQuery({
        content_id: contentId,
        with_text: true,
        cursor,
        sort_by: sortBy,
        order,
    })

    const handleChangeSort = (nextSort: ReviewsUrlSortBy) => {
        setCursor(undefined)
        setSort(nextSort)
    }

    const handleLoadMore = () => {
        setCursor(data?.items.at(-1)?.id)
    }

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <ContentReviewsFeedSkeleton />
    }

    if (data.items.length === 0) {
        return (
            <EmptyMessage>
                Здесь пока нет рецензий.
                <br />
                Оставьте первую — поделитесь своим мнением.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="space-y-3">
                <ContentReviewsFeedSort sort={sort} onSortChange={handleChangeSort} />
                {data.items.map(item => (
                    <ContentReviewsFeedItem
                        key={`content-reviews-feed-item-${item.id}`}
                        id={item.id}
                        text={item.text}
                        mark={item.mark}
                        username={item.user.username}
                        createdAt={item.createdAt}
                        canComplain={isAuth ? activeUserId !== item.user.id : false}
                    />
                ))}
            </div>

            {data.items.length < data.total ? <LoadMore isLoading={isFetching} onClick={handleLoadMore} /> : null}
        </div>
    )
}
