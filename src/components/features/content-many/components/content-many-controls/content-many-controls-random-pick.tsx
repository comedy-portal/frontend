'use client'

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
            emptyText={getEmptyText(isContentFiltered(filters), isAuth)}
        />
    )
}

const getEmptyText = (isFiltered: boolean, isAuth: boolean): string => {
    if (isFiltered) {
        return 'По этим фильтрам ничего не нашлось. Попробуйте их изменить.'
    }

    return isAuth
        ? 'Вы уже оценили всё, что здесь есть. Попробуйте другую категорию.'
        : 'Здесь пока ничего нет. Попробуйте другую категорию.'
}
