'use client'

import { useState } from 'react'

import { useDialog } from '@/components/providers/dialog-provider'
import { useQueryFilters } from '@/utils/filters/use-query-filters'
import {
    DEFAULT_VENUES_FILTERS,
    VenuesFiltersState,
    buildVenuesFiltersQueryString,
    parseVenuesFiltersFromSearchParams,
} from '@/utils/filters/venues-filters'
import { useVenueCities } from '@/utils/hooks/use-venue-cities'

import { FilterByCity } from '../components/filter-by-city'
import { FilterDialog } from '../components/filter-dialog'

export const VenuesFilter = () => {
    const dialog = useDialog()
    const [initialFilters, setFiltersToUrl] = useQueryFilters(
        parseVenuesFiltersFromSearchParams,
        buildVenuesFiltersQueryString,
    )
    const cities = useVenueCities()

    const [filters, setFilters] = useState<VenuesFiltersState>(initialFilters)

    const handleChangeCity = (city: string) => {
        setFilters(prev => ({ ...prev, city }))
    }

    const handleApplyFilters = () => {
        setFiltersToUrl(filters)
        dialog.close()
    }

    const handleResetFilters = () => {
        setFilters(prev => ({ ...DEFAULT_VENUES_FILTERS, sort: prev.sort }))
    }

    return (
        <FilterDialog onApply={handleApplyFilters} onReset={handleResetFilters}>
            <FilterByCity cities={cities} value={filters.city} onChange={handleChangeCity} />
        </FilterDialog>
    )
}
