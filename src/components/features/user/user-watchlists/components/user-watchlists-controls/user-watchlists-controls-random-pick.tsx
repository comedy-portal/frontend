'use client'

import { ReactNode } from 'react'

import Link from 'next/link'

import { RandomPickButton } from '@/components/features/common/random-pick/random-pick-button'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    buildWatchlistsFiltersQueryString,
    isWatchlistsFiltered,
    parseWatchlistsFiltersFromSearchParams,
} from '@/utils/filters/watchlists-filters'

type UserWatchlistsControlsRandomPickProps = {
    username: string
    isAuth: boolean
}

export const UserWatchlistsControlsRandomPick = ({ username, isAuth }: UserWatchlistsControlsRandomPickProps) => {
    const [filters] = useQueryFilters(parseWatchlistsFiltersFromSearchParams, buildWatchlistsFiltersQueryString)

    return (
        <RandomPickButton
            params={{
                types: filters.types,
                min_rating: filters.min_rating,
                max_rating: filters.max_rating,
                min_year: filters.min_year,
                max_year: filters.max_year,
                watchlist_username: username,
                // Rated by the viewer, not by the owner of the list
                not_watched: true,
            }}
            emptyMessage={getEmptyMessage(isWatchlistsFiltered(filters), isAuth)}
        />
    )
}

const getEmptyMessage = (isFiltered: boolean, isAuth: boolean): ReactNode => {
    if (isFiltered) {
        return (
            <>
                По&nbsp;этим фильтрам в&nbsp;избранном ничего не&nbsp;нашлось.
                <br />
                Попробуйте их&nbsp;изменить.
            </>
        )
    }

    return (
        <>
            {isAuth ? 'В этом избранном нет ничего, что Вы ещё не оценили.' : 'В этом избранном пока пусто.'}
            <br />
            Поищите что-нибудь новое на&nbsp;
            <Link href="/content" className="link">
                странице контента
            </Link>
            .
        </>
    )
}
