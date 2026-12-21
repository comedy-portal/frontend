import { KeyboardEvent, RefObject, useRef, useState } from 'react'

import { useOnClickOutside } from 'usehooks-ts'

import { useRouter } from 'next/navigation'

import { useSettings } from '@/components/providers/settings-provider'
import { Keys } from '@/utils/enums/common'
import { buildSearchUrl } from '@/utils/helpers/urls'
import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { useKeypress } from '@/utils/hooks/use-keypress'
import {
    addRecentSearch,
    clearRecentSearches,
    getRecentSearches,
    removeRecentSearch,
} from '@/utils/redux/features/user-slice'
import { useAppDispatch, useAppSelector } from '@/utils/redux/hooks'

import { SearchDropdown } from './components/search-dropdown'
import { SearchDropdownRecent } from './components/search-dropdown-recent'
import { SEARCH_PANEL_CLASS_NAMES, SearchInput, SearchSize } from './components/search-input'
import { useSearchPreview } from './hooks/use-search-preview'
import { useSearchShortcut } from './hooks/use-search-shortcut'
import { buildRecentSearchOptions, buildSearchOptions } from './utils/search-options'

type SearchProps = {
    size?: SearchSize
    hasShortcut?: boolean
    onSelect?: () => void
}

export const Search = ({ size = 'md', hasShortcut = false, onSelect }: SearchProps) => {
    const settings = useSettings()
    const dispatch = useAppDispatch()
    const isRehydrated = useIsRehydrated()
    const router = useRouter()
    const inputRef = useRef<HTMLInputElement>(null)
    const rootRef = useRef<HTMLDivElement>(null)

    const [searchTerm, setSearchTerm] = useState('')
    const [activeIndex, setActiveIndex] = useState(-1)
    const [isResultVisible, setIsResultVisible] = useState(false)

    const recentSearches = useAppSelector(getRecentSearches)

    const { query, data, isError } = useSearchPreview(searchTerm)

    const term = searchTerm.trim()
    const isTermValid = term.length >= settings.validation.searchQuery.minLength
    // An empty field shows the recent queries; they come from the saved state, so only after it loads
    const isRecentVisible = isResultVisible && term === '' && isRehydrated && recentSearches.length > 0
    const isDropdownVisible = isResultVisible && isTermValid
    const searchOptions = data ? buildSearchOptions(data, query) : []
    const options = isRecentVisible ? buildRecentSearchOptions(recentSearches) : searchOptions
    const activeOptionId = options[activeIndex]?.id

    const handleHideResults = () => {
        setIsResultVisible(false)
        setActiveIndex(-1)
    }

    const handleShowResults = () => {
        setIsResultVisible(true)
    }

    const handleChangeSearchTerm = (value: string) => {
        setSearchTerm(value)
        setActiveIndex(-1)
        setIsResultVisible(true)
    }

    const handleClearSearch = () => {
        setSearchTerm('')
        handleHideResults()
    }

    // A chosen result keeps its query in the recent ones; the search page saves the queries opened there
    const handleSelectResult = () => {
        if (isTermValid) {
            dispatch(addRecentSearch(term))
        }

        handleClearSearch()
        inputRef.current?.blur()
        onSelect?.()
    }

    const handleRemoveRecentSearch = (search: string) => {
        dispatch(removeRecentSearch(search))
        setActiveIndex(-1)
        inputRef.current?.focus()
    }

    const handleClearRecentSearches = () => {
        dispatch(clearRecentSearches())
        setActiveIndex(-1)
    }

    const handleFocusSearch = () => {
        inputRef.current?.focus()
        handleShowResults()
    }

    // Arrows move through the results; Enter opens the chosen one, or the search page when none is chosen
    const handleNavigateResults = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()

            if (options.length === 0) {
                return
            }

            setIsResultVisible(true)
            setActiveIndex(index => getNextIndex(index, options.length, event.key === 'ArrowDown' ? 1 : -1))
            return
        }

        if (event.key !== Keys.ENTER) {
            return
        }

        event.preventDefault()
        const href = options[activeIndex]?.href ?? (isTermValid ? buildSearchUrl(term) : null)

        if (href) {
            router.push(href)
            handleSelectResult()
        }
    }

    useKeypress(Keys.ESCAPE, handleHideResults)
    useSearchShortcut(hasShortcut, handleFocusSearch)

    // TODO: Consider switching to a different package or waiting for a fix
    // Issue: `useOnClickOutside` does not support a `null` ref
    // More details: https://github.com/juliencrn/usehooks-ts/issues/663
    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, handleHideResults)

    return (
        <div ref={rootRef} className="relative w-full">
            <SearchInput
                ref={inputRef}
                searchTerm={searchTerm}
                activeOptionId={activeOptionId}
                size={size}
                hasShortcut={hasShortcut}
                isResultVisible={isDropdownVisible || isRecentVisible}
                onChange={handleChangeSearchTerm}
                onFocus={handleShowResults}
                onKeyDown={handleNavigateResults}
                onClear={handleClearSearch}
            />

            {isRecentVisible ? (
                <SearchDropdownRecent
                    searches={recentSearches}
                    activeOptionId={activeOptionId}
                    panelClassName={SEARCH_PANEL_CLASS_NAMES[size]}
                    onSelect={handleSelectResult}
                    onRemove={handleRemoveRecentSearch}
                    onClear={handleClearRecentSearches}
                />
            ) : null}

            {isDropdownVisible ? (
                <SearchDropdown
                    query={query}
                    result={data}
                    activeOptionId={activeOptionId}
                    panelClassName={SEARCH_PANEL_CLASS_NAMES[size]}
                    isError={isError}
                    onSelect={handleSelectResult}
                />
            ) : null}
        </div>
    )
}

// Wraps around, so Up from the field goes to the link to all results
const getNextIndex = (index: number, count: number, step: 1 | -1): number => {
    if (index === -1) {
        return step === 1 ? 0 : count - 1
    }

    return (index + step + count) % count
}
