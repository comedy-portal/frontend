import { useDebounceValue } from 'usehooks-ts'

import { useSettings } from '@/components/providers/settings-provider'
import { searchAPI } from '@/utils/redux/services/search/search.api'

const SEARCH_DEBOUNCE_MS = 300

// `currentData` belongs to the current query only, so results of the previous one never show while the next loads
export const useSearchPreview = (searchTerm: string) => {
    const settings = useSettings()

    const [debouncedTerm] = useDebounceValue(searchTerm.trim(), SEARCH_DEBOUNCE_MS)

    const { minLength, maxLength } = settings.validation.searchQuery
    const isQueryValid = debouncedTerm.length >= minLength && debouncedTerm.length <= maxLength

    const { currentData, isError } = searchAPI.useSearchQuery({ query: debouncedTerm }, { skip: !isQueryValid })

    return { query: debouncedTerm, data: isQueryValid ? currentData : undefined, isError }
}
