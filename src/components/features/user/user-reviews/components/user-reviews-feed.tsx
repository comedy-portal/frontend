'use client'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import {
    buildReviewsFiltersQueryString,
    getReviewsSortParams,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import { getLoadedItems } from '@/utils/redux/services/cache'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

import { UserReviewsFeedItem } from './user-reviews-feed-item'
import { UserReviewsFeedSkeleton } from './user-reviews-feed-skeleton'

type UserReviewsFeedProps = {
    userId: number
    activeUserId: number | null
    isAuth: boolean
}

export const UserReviewsFeed = ({ userId, activeUserId, isAuth }: UserReviewsFeedProps) => {
    const [filters] = useQueryFilters(parseReviewsFiltersFromSearchParams, buildReviewsFiltersQueryString)

    const { sortBy, order } = getReviewsSortParams(filters.sort)

    const { currentData, hasNextPage, isFetchingNextPage, isError, fetchNextPage } =
        reviewsAPI.useGetReviewsInfiniteQuery({
            user_id: userId,
            sort_by: sortBy,
            order,
            with_text: filters.with_text,
            types: filters.types,
            content_min_year: filters.content_min_year,
            content_max_year: filters.content_max_year,
        })

    const items = getLoadedItems(currentData)
    const isOwnProfile = isAuth && activeUserId === userId

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError) {
        return <CommonError />
    }

    if (!items) {
        return <UserReviewsFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <EmptyMessage>
                Список оценок и рецензий пуст. Попробуйте зайти позже или изменить фильтр.
                <br />
                Каждый зарегистрированный пользователь может оставить рецензию на контент или просто оценить его.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="space-y-3">
                {items.map(item => (
                    <UserReviewsFeedItem
                        key={`user-reviews-feed-item-${item.id}`}
                        review={item}
                        isMyReview={isOwnProfile ? item.user.id === activeUserId : false}
                        // A mark without a text has nothing to complain about
                        canComplain={isAuth && item.text ? item.user.id !== activeUserId : false}
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
