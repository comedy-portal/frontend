'use client'

import { RandomPickButton } from '@/components/features/common/random-pick/random-pick-button'
import { ContentType } from '@/utils/enums/common'
import { buildContentFiltersQueryString, parseContentFiltersFromSearchParams } from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

type ContentManyControlsRandomPickProps = {
    type?: ContentType
}

export const ContentManyControlsRandomPick = ({ type }: ContentManyControlsRandomPickProps) => {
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
            emptyText="Подходящих выступлений не нашлось. Попробуйте изменить фильтры или выбрать другую категорию."
        />
    )
}
