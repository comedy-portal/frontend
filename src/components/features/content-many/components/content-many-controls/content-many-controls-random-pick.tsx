'use client'

import { ReactNode } from 'react'

import { RandomPickButton } from '@/components/features/common/random-pick/random-pick-button'
import { ContentType } from '@/utils/enums/common'
import {
    buildContentFiltersQueryString,
    isContentFiltered,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

type ContentManyControlsRandomPickProps = {
    type?: ContentType
    isAuth: boolean
}

export const ContentManyControlsRandomPick = ({ type, isAuth }: ContentManyControlsRandomPickProps) => {
    const [filters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

    return (
        <RandomPickButton
            params={{
                type,
                min_rating: filters.min_rating,
                max_rating: filters.max_rating,
                min_year: filters.min_year,
                max_year: filters.max_year,
                // Even when the list shows the rated content: the pick is something new to watch
                not_watched: true,
            }}
            emptyMessage={getEmptyMessage(isContentFiltered(filters), isAuth)}
        />
    )
}

const getEmptyMessage = (isFiltered: boolean, isAuth: boolean): ReactNode => {
    if (isFiltered) {
        return (
            <>
                {isAuth ? 'По этим фильтрам нет ничего, что Вы ещё не оценили.' : 'По этим фильтрам ничего не нашлось.'}
                <br />
                Попробуйте их&nbsp;изменить.
            </>
        )
    }

    return (
        <>
            {isAuth ? 'Вы уже оценили всё в этом разделе.' : 'В этом разделе пока ничего нет.'}
            <br />
            Загляните позже, когда мы&nbsp;добавим новые выступления.
        </>
    )
}
