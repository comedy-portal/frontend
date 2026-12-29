import { XIcon } from 'lucide-react'

import Link from 'next/link'

import { getRecentSearches, removeRecentSearch } from '@/redux/features/user-slice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { SearchTab, buildSearchUrl } from '@/utils/helpers/urls'
import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'

type SearchPageRecentProps = {
    tab?: SearchTab
    onSelect: (search: string) => void
}

// The same recent queries as in the header search
export const SearchPageRecent = ({ tab, onSelect }: SearchPageRecentProps) => {
    const isRehydrated = useIsRehydrated()

    const recentSearches = useAppSelector(getRecentSearches)
    const dispatch = useAppDispatch()

    const handleRemoveSearch = (search: string) => {
        dispatch(removeRecentSearch(search))
    }

    if (!isRehydrated || recentSearches.length === 0) {
        return null
    }

    return (
        <ul aria-label="Недавние запросы" className="flex flex-wrap gap-2">
            {recentSearches.map(search => (
                <li
                    key={`search-page-recent-${search}`}
                    className="flex max-w-full items-center rounded bg-gray-200 text-xs text-gray-500 hover:bg-gray-500 hover:text-white"
                >
                    <Link
                        href={buildSearchUrl(search, tab)}
                        replace
                        className="touch-area relative min-w-0 py-1 pl-3"
                        onNavigate={() => onSelect(search)}
                    >
                        <span className="block max-w-60 truncate">{search}</span>
                    </Link>
                    <button
                        type="button"
                        aria-label={`Удалить запрос «${search}»`}
                        className="touch-area relative cursor-pointer px-2 py-1 opacity-60 hover:opacity-100"
                        onClick={() => handleRemoveSearch(search)}
                    >
                        <XIcon size={14} />
                    </button>
                </li>
            ))}
        </ul>
    )
}
