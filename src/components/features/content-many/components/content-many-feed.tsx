'use client'

import { useState } from 'react'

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
import { contentAPI } from '@/utils/redux/services/content/content.api'

import { ContentManyFeedSkeleton } from './content-many-feed-skeleton'

type ContentManyFeedProps = {
    type?: ContentType
    isAuth: boolean
}

export const ContentManyFeed = ({ type, isAuth }: ContentManyFeedProps) => {
    const [filters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

    const [pagination, setPagination] = useState<{ filterKey: string; cursor?: number }>({ filterKey: '' })

    const { sortBy, order } = getContentSortParams(filters.sort)
    // The cursor belongs to one set of filters: changing a filter starts from the first page
    const filterKey = JSON.stringify({ ...filters, type })
    const cursor = pagination.filterKey === filterKey ? pagination.cursor : undefined

    const { data, isFetching, isSuccess, isError } = contentAPI.useGetContentManyQuery({
        sort_by: sortBy,
        order,
        type,
        min_rating: filters.min_rating,
        max_rating: filters.max_rating,
        min_year: filters.min_year,
        max_year: filters.max_year,
        cursor,
        not_watched: filters.not_watched,
    })

    const handleLoadMore = () => {
        setPagination({ filterKey, cursor: data?.items.at(-1)?.id })
    }

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <ContentManyFeedSkeleton />
    }

    if (data.items.length === 0) {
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
                {data.items.map(item => (
                    <ContentBlock
                        key={`content-many-feed-item-${item.id}`}
                        id={item.id}
                        name={item.name}
                        type={item.type}
                        year={item.year}
                        duration={item.duration}
                        avgRating={item.rating.avgRating}
                        myRating={item.reviews?.[0]?.mark}
                        imageUrl={item.contentImages[0]?.url}
                        author={getAuthorDisplayNameForContent(item)}
                        isInWatchlist={(item.watchlists?.length ?? 0) > 0}
                        isAuth={isAuth}
                        hasWatchlistControl={false}
                    />
                ))}
            </div>

            {data.items.length < data.total ? <LoadMore isLoading={isFetching} onClick={handleLoadMore} /> : null}
        </div>
    )
}
