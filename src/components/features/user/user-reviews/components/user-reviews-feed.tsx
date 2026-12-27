'use client'

import Link from 'next/link'

import { FilteredEmptyMessage } from '@/components/features/common/filtered-empty-message'
import { SignUpLink } from '@/components/features/common/sign-up-link'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/redux/services/cache'
import { reviewsAPI } from '@/redux/services/reviews/reviews.api'
import {
    DEFAULT_REVIEWS_FILTERS,
    buildReviewsFiltersQueryString,
    getReviewsSortParams,
    isReviewsFiltered,
    parseReviewsFiltersFromSearchParams,
} from '@/utils/filters/reviews-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

import { UserReviewsFeedItem } from './user-reviews-feed-item'
import { UserReviewsFeedSkeleton } from './user-reviews-feed-skeleton'

type UserReviewsFeedProps = {
    userId: number
    activeUserId: number | null
    isAuth: boolean
}

export const UserReviewsFeed = ({ userId, activeUserId, isAuth }: UserReviewsFeedProps) => {
    const [filters, setFilters] = useQueryFilters(parseReviewsFiltersFromSearchParams, buildReviewsFiltersQueryString)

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

    const handleResetFilters = () => {
        setFilters({ ...DEFAULT_REVIEWS_FILTERS, sort: filters.sort })
    }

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
        if (isReviewsFiltered(filters)) {
            return <FilteredEmptyMessage onReset={handleResetFilters} />
        }

        return isOwnProfile ? (
            <EmptyMessage>
                Вы&nbsp;пока ничего не&nbsp;оценили.
                <br />
                На&nbsp;
                <Link href="/content" className="link">
                    странице контента
                </Link>{' '}
                Вы&nbsp;можете найти то, что уже смотрели, и&nbsp;поставить оценку.
            </EmptyMessage>
        ) : (
            <EmptyMessage>
                У&nbsp;этого пользователя пока нет оценок и&nbsp;рецензий.
                <br />
                {isAuth ? (
                    'Когда они появятся, Вы увидите их здесь.'
                ) : (
                    <>
                        <SignUpLink>Войдите</SignUpLink>, чтобы оценивать выступления и&nbsp;писать свои рецензии.
                    </>
                )}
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
                        isAuth={isAuth}
                        isMyReview={isOwnProfile}
                        // A mark without a text has nothing to complain about
                        canComplain={item.text ? !isOwnProfile : false}
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
