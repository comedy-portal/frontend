import { useSearchParams } from 'next/navigation'

import { useSettings } from '@/components/providers/settings-provider'
import { searchAPI } from '@/utils/redux/services/search/search.api'

// The query of the search page and its three lists; the tabs and the pages share the cached results
export const useSearchPageQuery = () => {
    const searchParams = useSearchParams()
    const settings = useSettings()

    const query = searchParams.get('query')?.trim() ?? ''
    const { minLength, maxLength } = settings.validation.searchQuery
    const isQueryValid = query.length >= minLength && query.length <= maxLength
    const options = { skip: !isQueryValid }

    const content = searchAPI.useSearchContentInfiniteQuery({ query }, options)
    const comedians = searchAPI.useSearchComediansInfiniteQuery({ query }, options)
    const groups = searchAPI.useSearchGroupsInfiniteQuery({ query }, options)

    return { query, isQueryValid, content, comedians, groups }
}
