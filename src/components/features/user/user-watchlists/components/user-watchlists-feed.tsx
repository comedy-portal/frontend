'use client'

import Link from 'next/link'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { FilteredEmptyMessage } from '@/components/features/common/filtered-empty-message'
import { SignUpLink } from '@/components/features/common/sign-up-link'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { watchlistsAPI } from '@/redux/services/watchlists/watchlists.api'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    DEFAULT_WATCHLISTS_FILTERS,
    buildWatchlistsFiltersQueryString,
    getWatchlistsSortParams,
    isWatchlistsFiltered,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'

import { UserWatchlistsFeedSkeleton } from './user-watchlists-feed-skeleton'

type UserWatchlistsFeedProps = {
    username: string
    userId: number
    activeUserId: number | null
    isAuth: boolean
}

export const UserWatchlistsFeed = ({ username, userId, activeUserId, isAuth }: UserWatchlistsFeedProps) => {
    const [filters, setFilters] = useQueryFilters(
        parseWatchlistsFiltersFromSearchParams,
        buildWatchlistsFiltersQueryString,
    )

    const { sortBy, order } = getWatchlistsSortParams(filters.sort)

    const { currentData: data, isError } = watchlistsAPI.useGetWatchlistQuery({
        username,
        sort_by: sortBy,
        order,
        types: filters.types,
        min_rating: filters.min_rating,
        max_rating: filters.max_rating,
        min_year: filters.min_year,
        max_year: filters.max_year,
    })

    const isOwnProfile = isAuth && activeUserId === userId

    const handleResetFilters = () => {
        setFilters({ ...DEFAULT_WATCHLISTS_FILTERS, sort: filters.sort })
    }

    if (isError) {
        return <CommonError />
    }

    if (!data) {
        return <UserWatchlistsFeedSkeleton />
    }

    if (data.length === 0) {
        if (isWatchlistsFiltered(filters)) {
            return <FilteredEmptyMessage onReset={handleResetFilters} />
        }

        return isOwnProfile ? (
            <EmptyMessage>
                В&nbsp;Вашем избранном пока пусто.
                <br />
                На&nbsp;
                <Link href="/content" className="link">
                    странице контента
                </Link>{' '}
                Вы&nbsp;можете выбрать то, что хотите посмотреть позже, и&nbsp;нажать на&nbsp;закладку на&nbsp;карточке.
            </EmptyMessage>
        ) : (
            <EmptyMessage>
                В&nbsp;избранном этого пользователя пока пусто.
                <br />
                {isAuth ? (
                    'Сохранённые выступления появятся здесь.'
                ) : (
                    <>
                        <SignUpLink>Войдите</SignUpLink>, чтобы сохранять выступления в&nbsp;своё избранное.
                    </>
                )}
            </EmptyMessage>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-6">
            {data.map(item => (
                <ContentBlockRow
                    key={`user-watchlists-feed-item-${item.id}`}
                    content={item.content}
                    author={getAuthorDisplayNameForContent(item.content)}
                    isAuth={isAuth}
                />
            ))}
        </div>
    )
}
