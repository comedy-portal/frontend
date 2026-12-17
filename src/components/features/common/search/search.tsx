'use client'

import { RefObject, useRef, useState } from 'react'

import { useOnClickOutside } from 'usehooks-ts'

import { Keys } from '@/utils/enums/common'
import { useKeypress } from '@/utils/hooks/use-keypress'

import { SearchInput } from './components/search-input'
import { SearchResult } from './components/search-result'

type SearchProps = {
    onSelect?: () => void
}

export const Search = ({ onSelect }: SearchProps) => {
    const rootRef = useRef<HTMLDivElement>(null)

    const [searchTerm, setSearchTerm] = useState('')
    const [isResultVisible, setIsResultVisible] = useState(false)

    const handleHideResults = () => {
        setIsResultVisible(false)
    }

    const handleShowResults = () => {
        setIsResultVisible(true)
    }

    const handleClearSearch = () => {
        setSearchTerm('')
        setIsResultVisible(false)
    }

    const handleSelectResult = () => {
        handleClearSearch()
        onSelect?.()
    }

    useKeypress(Keys.ESCAPE, handleHideResults)

    // TODO: Consider switching to a different package or waiting for a fix
    // Issue: `useOnClickOutside` does not support a `null` ref
    // More details: https://github.com/juliencrn/usehooks-ts/issues/663
    useOnClickOutside(rootRef as RefObject<HTMLDivElement>, handleHideResults)

    return (
        <div ref={rootRef} className="relative w-full lg:w-60 xl:w-100">
            <SearchInput
                searchTerm={searchTerm}
                isResultVisible={isResultVisible}
                onChange={setSearchTerm}
                onClick={handleShowResults}
                onClear={handleClearSearch}
            />

            <SearchResult searchTerm={searchTerm} isResultVisible={isResultVisible} onSelect={handleSelectResult} />
        </div>
    )
}
