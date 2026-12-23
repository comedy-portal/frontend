'use client'

import { ContentFilter } from '@/components/features/dialogs/filters/content-filter/content-filter'
import { FilterButton } from '@/components/ui/filter-button'
import {
    buildContentFiltersQueryString,
    isContentFiltered,
    parseContentFiltersFromSearchParams,
} from '@/utils/filters/content-filters'
import { useQueryFilters } from '@/utils/filters/use-query-filters'

type ContentManyControlsFilterProps = {
    currentYear: number
    isAuth: boolean
}

export const ContentManyControlsFilter = ({ currentYear, isAuth }: ContentManyControlsFilterProps) => {
    const [filters] = useQueryFilters(parseContentFiltersFromSearchParams, buildContentFiltersQueryString)

    return (
        <FilterButton
            filterComponent={<ContentFilter currentYear={currentYear} isAuth={isAuth} />}
            isActive={isContentFiltered(filters)}
        />
    )
}
