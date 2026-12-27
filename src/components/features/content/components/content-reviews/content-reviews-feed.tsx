import { useState } from 'react'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/redux/services/cache'
import { reviewsAPI } from '@/redux/services/reviews/reviews.api'
import { ReviewsUrlSortBy, getReviewsSortParams } from '@/utils/filters/reviews-filters'
import { CONTENT_REVIEWS_ANCHOR } from '@/utils/helpers/urls'
import { getUserDisplayName } from '@/utils/helpers/users'
import { useKeepHashTargetInView } from '@/utils/hooks/use-keep-hash-target-in-view'
import { OwnReview } from '@/utils/types/common'

import { useOpenReviewDialog } from '../../hooks/use-open-review-dialog'
import { ContentReviewsFeedItem } from './content-reviews-feed-item'
import { ContentReviewsFeedSkeleton } from './content-reviews-feed-skeleton'
import { ContentReviewsFeedSort } from './content-reviews-feed-sort'

type ContentReviewsFeedProps = {
    contentId: number
    activeUserId: number | null
    myReview?: OwnReview
    isAuth: boolean
}

export const ContentReviewsFeed = ({ contentId, activeUserId, myReview, isAuth }: ContentReviewsFeedProps) => {
    const [sort, setSort] = useState(ReviewsUrlSortBy.DATE_DESC)

    const { sortBy, order } = getReviewsSortParams(sort)

    const { currentData, hasNextPage, isFetchingNextPage, isError, fetchNextPage } =
        reviewsAPI.useGetReviewsByContentInfiniteQuery({
            content_id: contentId,
            with_text: true,
            sort_by: sortBy,
            order,
        })

    const items = getLoadedItems(currentData)

    const handleOpenReviewDialog = useOpenReviewDialog(contentId, myReview, isAuth)

    useKeepHashTargetInView(CONTENT_REVIEWS_ANCHOR)

    const handleChangeSort = (nextSort: ReviewsUrlSortBy) => {
        setSort(nextSort)
    }

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError) {
        return <CommonError />
    }

    if (!items) {
        return <ContentReviewsFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <EmptyMessage>
                Здесь пока нет рецензий.
                <br />
                <button type="button" className="link cursor-pointer" onClick={handleOpenReviewDialog}>
                    {isAuth ? 'Напишите рецензию' : 'Войдите'}
                </button>
                {getReviewActionEnding(isAuth, Boolean(myReview))}
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="space-y-3">
                <ContentReviewsFeedSort sort={sort} onSortChange={handleChangeSort} />
                {items.map(item => (
                    <ContentReviewsFeedItem
                        key={`content-reviews-feed-item-${item.id}`}
                        id={item.id}
                        contentId={contentId}
                        text={item.text}
                        mark={item.mark}
                        username={item.user.username}
                        displayName={getUserDisplayName(item.user)}
                        createdAt={item.createdAt}
                        isAuth={isAuth}
                        isMyReview={isAuth ? activeUserId === item.user.id : false}
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}

// The rest of the sentence that starts with the link
const getReviewActionEnding = (isAuth: boolean, hasMyRating: boolean): string => {
    if (!isAuth) {
        return ', чтобы написать первую.'
    }

    return hasMyRating ? ' к своей оценке, она будет первой.' : ', она будет первой.'
}
