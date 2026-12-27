'use client'

import { ContentBlock } from '@/components/features/common/content-block/content-block'
import { ContentEmptyMessage } from '@/components/features/common/content-empty-message'
import { FilteredEmptyMessage } from '@/components/features/common/filtered-empty-message'
import { CommonError } from '@/components/ui/common-error'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/redux/services/cache'
import { contentAPI } from '@/redux/services/content/content.api'
import { ContentType } from '@/utils/enums/common'
import {
    DEFAULT_CONTENT_FILTERS,
    buildContentFiltersQueryString,
    getContentSortParams,
    isContentFiltered,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'

import { ContentManyFeedSkeleton } from './content-many-feed-skeleton'

type ContentManyFeedProps = {
    type?: ContentType
    isAuth: boolean
}

export const ContentManyFeed = ({ type, isAuth }: ContentManyFeedProps) => {
    const [filters, setFilters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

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

    const handleResetFilters = () => {
        setFilters({ ...DEFAULT_CONTENT_FILTERS, sort: filters.sort })
    }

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
        return isContentFiltered(filters) ? (
            <FilteredEmptyMessage onReset={handleResetFilters} />
        ) : (
            <ContentEmptyMessage isAuth={isAuth}>В&nbsp;этой категории пока ничего нет.</ContentEmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map(item => (
                    <ContentBlock
                        key={`content-many-feed-item-${item.id}`}
                        content={item}
                        author={getAuthorDisplayNameForContent(item)}
                        isAuth={isAuth}
                        shouldOpenInNewTab
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
