'use client'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    buildWatchlistsFiltersQueryString,
    getWatchlistsSortParams,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { watchlistsAPI } from '@/utils/redux/services/watchlists/watchlists.api'

import { UserWatchlistsFeedSkeleton } from './user-watchlists-feed-skeleton'

type UserWatchlistsFeedProps = {
    username: string
    isAuth: boolean
}

export const UserWatchlistsFeed = ({ username, isAuth }: UserWatchlistsFeedProps) => {
    const [filters] = useQueryFilters(parseWatchlistsFiltersFromSearchParams, buildWatchlistsFiltersQueryString)

    const { sortBy, order } = getWatchlistsSortParams(filters.sort)

    const { data, isFetching, isSuccess, isError } = watchlistsAPI.useGetWatchlistQuery({
        username,
        sort_by: sortBy,
        order,
        types: filters.types,
        min_rating: filters.min_rating,
        max_rating: filters.max_rating,
        min_year: filters.min_year,
        max_year: filters.max_year,
    })

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess || isFetching) {
        return <UserWatchlistsFeedSkeleton />
    }

    if (data.length === 0) {
        return (
            <EmptyMessage>
                Список избранного пуст. Попробуйте зайти позже или изменить фильтры.
                <br />
                Каждый зарегистрированный пользователь может добавить контент в&nbsp;своё избранное.
            </EmptyMessage>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:block lg:space-y-6">
            {data.map(item => (
                <ContentBlockRow
                    key={`user-watchlists-feed-item-${item.id}`}
                    id={item.content.id}
                    name={item.content.name}
                    description={item.content.metaInfo?.description}
                    type={item.content.type}
                    year={item.content.year}
                    duration={item.content.duration}
                    avgRating={item.content.rating.avgRating}
                    myRating={item.content.reviews?.[0]?.mark}
                    imageUrl={item.content.contentImages[0]?.url}
                    author={getAuthorDisplayNameForContent(item.content)}
                    isInWatchlist={(item.content.watchlists?.length ?? 0) > 0}
                    isAuth={isAuth}
                />
            ))}
        </div>
    )
}
