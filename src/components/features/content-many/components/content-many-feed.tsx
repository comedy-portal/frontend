'use client'

import { ContentBlock } from '@/components/features/common/content-block/content-block'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { ContentType } from '@/utils/enums/common'
import {
    buildContentFiltersQueryString,
    getContentSortParams,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { getLoadedItems } from '@/utils/redux/services/cache'
import { contentAPI } from '@/utils/redux/services/content/content.api'

import { ContentManyFeedSkeleton } from './content-many-feed-skeleton'

type ContentManyFeedProps = {
    type?: ContentType
    isAuth: boolean
}

export const ContentManyFeed = ({ type, isAuth }: ContentManyFeedProps) => {
    const [filters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

    const { sortBy, order } = getContentSortParams(filters.sort)

    const { currentData, hasNextPage, isFetchingNextPage, isError, fetchNextPage } =
        contentAPI.useGetContentManyInfiniteQuery({
            sort_by: sortBy,
            order,
            type,
            min_rating: filters.min_rating,
            max_rating: filters.max_rating,
            min_year: filters.min_year,
            max_year: filters.max_year,
            not_watched: filters.not_watched,
        })

    const items = getLoadedItems(currentData)

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError) {
        return <CommonError />
    }

    if (!items) {
        return <ContentManyFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <EmptyMessage>
                Контент в этой категории пока отсутствует.
                <br />
                Попробуйте выбрать другую категорию или изменить фильтры.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-3 lg:grid-cols-3 xl:grid-cols-4">
                {items.map(item => (
                    <ContentBlock
                        key={`content-many-feed-item-${item.id}`}
                        content={item}
                        author={getAuthorDisplayNameForContent(item)}
                        isAuth={isAuth}
                        hasWatchlistControl={false}
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
