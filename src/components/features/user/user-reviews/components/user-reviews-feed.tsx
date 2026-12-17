'use client'

import { useState } from 'react'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import {
    buildReviewsFiltersQueryString,
    getReviewsSortParams,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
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

    const [pagination, setPagination] = useState<{ filterKey: string; cursor?: number }>({ filterKey: '' })

    const { sortBy, order } = getReviewsSortParams(filters.sort)
    // The cursor belongs to one set of filters: changing a filter starts from the first page
    const filterKey = JSON.stringify({ ...filters, userId })
    const cursor = pagination.filterKey === filterKey ? pagination.cursor : undefined
    const isOwnProfile = isAuth && activeUserId === userId

    const { data, isFetching, isSuccess, isError } = reviewsAPI.useGetReviewsQuery({
        user_id: userId,
        sort_by: sortBy,
        order,
        cursor,
        with_text: filters.with_text,
        types: filters.types,
        content_min_year: filters.content_min_year,
        content_max_year: filters.content_max_year,
    })

    const handleLoadMore = () => {
        setPagination({ filterKey, cursor: data?.items.at(-1)?.id })
    }

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <UserReviewsFeedSkeleton />
    }

    if (data.items.length === 0) {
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
                {data.items.map(item => (
                    <UserReviewsFeedItem
                        key={`user-reviews-feed-item-${item.id}`}
                        review={item}
                        isMyReview={isOwnProfile ? item.user.id === activeUserId : false}
                    />
                ))}
            </div>

            {data.items.length < data.total ? <LoadMore isLoading={isFetching} onClick={handleLoadMore} /> : null}
        </div>
    )
}
