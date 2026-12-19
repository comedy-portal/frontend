import { buildComedianUrl, buildContentUrl, buildGroupUrl, buildSearchUrl } from '@/utils/helpers/urls'
import { SearchResult } from '@/utils/types/search'

export type SearchOption = {
    id: string
    href: string
}

// The results in the order of the dropdown, for the arrow keys; the link to all results ends the list
export const buildSearchOptions = (result: SearchResult, query: string): SearchOption[] => {
    const options: SearchOption[] = [
        ...result.content.items.map(item => ({
            id: buildSearchOptionId(`content-${item.id}`),
            href: buildContentUrl(item.type, item.id),
        })),
        ...result.comedians.items.map(item => ({
            id: buildSearchOptionId(`comedian-${item.slug}`),
            href: buildComedianUrl(item.slug),
        })),
        ...result.groups.items.map(item => ({
            id: buildSearchOptionId(`group-${item.slug}`),
            href: buildGroupUrl(item.slug),
        })),
    ]

    return options.length > 0 ? [...options, { id: buildSearchOptionId('all'), href: buildSearchUrl(query) }] : []
}

export const buildRecentSearchOptions = (searches: string[]): SearchOption[] => {
    return searches.map((search, index) => ({
        id: buildSearchOptionId(`recent-${index}`),
        href: buildSearchUrl(search),
    }))
}

export const buildSearchOptionId = (key: string): string => {
    return `search-option-${key}`
}
