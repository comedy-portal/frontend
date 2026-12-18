import { useEffect } from 'react'

import { useDebounceCallback } from 'usehooks-ts'

import { useSettings } from '@/components/providers/settings-provider'
import { messages } from '@/messages'
import { formatComedianName } from '@/utils/helpers/authors'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { buildComedianUrl, buildContentUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { searchAPI } from '@/utils/redux/services/search/search.api'

import { SearchResultItem } from './search-result-item'
import { SearchResultSkeleton } from './search-result-skeleton'

const SEARCH_DEBOUNCE_MS = 500

type SearchResultProps = {
    searchTerm: string
    isResultVisible: boolean
    onSelect: () => void
}

export const SearchResult = ({ searchTerm, isResultVisible, onSelect }: SearchResultProps) => {
    const settings = useSettings()

    const [search, { data, isSuccess, isError }] = searchAPI.useLazySearchQuery()

    const debouncedSearch = useDebounceCallback(search, SEARCH_DEBOUNCE_MS)

    const { minLength, maxLength } = settings.validation.searchQuery
    const query = searchTerm.trim()
    const isQueryValid = query.length >= minLength && query.length <= maxLength
    const items = isSuccess && isQueryValid ? data : null
    const isEmpty =
        items !== null && items.comedians.length === 0 && items.groups.length === 0 && items.content.length === 0

    useEffect(() => {
        if (isQueryValid) {
            void debouncedSearch({ query })
        }
    }, [debouncedSearch, isQueryValid, query])

    if (isError) {
        return <div className="p-3 text-sm text-red-500">{messages.COMMON_ERROR_MESSAGE}</div>
    }

    if (!isQueryValid || !isResultVisible) {
        return null
    }

    if (!items) {
        return <SearchResultSkeleton />
    }

    if (isEmpty) {
        return (
            <div className="absolute top-0 right-0 left-0 z-0 rounded-lg bg-white px-2 pt-15 pb-5 text-center text-sm text-gray-500 shadow">
                Ничего не найдено
            </div>
        )
    }

    return (
        <div className="absolute top-0 right-0 left-0 z-0 rounded-lg bg-white p-1 pt-10 shadow">
            {items.content.length > 0 ? (
                <div>
                    <div className="p-2 text-sm text-gray-500">Контент</div>
                    {items.content.map(item => (
                        <SearchResultItem
                            key={`search-result-item-content-${item.id}`}
                            title={item.name}
                            info={`${item.year} / ${getContentTypeLabel(item.type)}`}
                            href={buildContentUrl(item.type, item.id)}
                            onSelect={onSelect}
                        />
                    ))}
                </div>
            ) : null}

            {items.comedians.length > 0 ? (
                <div>
                    <div className="p-2 text-sm text-gray-500">Комики</div>
                    {items.comedians.map(item => (
                        <SearchResultItem
                            key={`search-result-item-comedian-${item.slug}`}
                            title={formatComedianName(item)}
                            href={buildComedianUrl(item.slug)}
                            onSelect={onSelect}
                        />
                    ))}
                </div>
            ) : null}

            {items.groups.length > 0 ? (
                <div>
                    <div className="p-2 text-sm text-gray-500">Группы</div>
                    {items.groups.map(item => (
                        <SearchResultItem
                            key={`search-result-item-group-${item.slug}`}
                            title={item.name}
                            href={buildGroupUrl(item.slug)}
                            onSelect={onSelect}
                        />
                    ))}
                </div>
            ) : null}
        </div>
    )
}
