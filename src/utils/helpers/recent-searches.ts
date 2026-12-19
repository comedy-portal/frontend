const RECENT_SEARCHES_LIMIT = 8
const NO_RECENT_SEARCHES: string[] = []

// The list comes from the browser storage, where anything can be; a broken value means no history
export const parseRecentSearches = (value: unknown): string[] => {
    return Array.isArray(value) && value.every(item => typeof item === 'string') ? value : NO_RECENT_SEARCHES
}

// The newest query goes first; the same query typed again moves up instead of repeating
export const prependRecentSearch = (searches: string[], query: string): string[] => {
    const normalizedQuery = query.trim().replace(/\s+/g, ' ')

    if (!normalizedQuery) {
        return searches
    }

    const key = normalizedQuery.toLowerCase()

    return [normalizedQuery, ...searches.filter(search => search.toLowerCase() !== key)].slice(0, RECENT_SEARCHES_LIMIT)
}
