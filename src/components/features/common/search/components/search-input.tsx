import { ChangeEvent, KeyboardEvent, Ref } from 'react'

import classNames from 'classnames'
import { SearchIcon, XIcon } from 'lucide-react'

export const SEARCH_LISTBOX_ID = 'search-listbox'

// The dropdown panels sit under the field and wrap it, so the field looks part of them
export const SEARCH_PANEL_CLASS_NAME = 'absolute top-0 right-0 left-0 z-0 rounded-lg bg-white p-1 pt-10 shadow'

type SearchInputProps = {
    ref: Ref<HTMLInputElement>
    searchTerm: string
    activeOptionId?: string
    isResultVisible: boolean
    onChange: (value: string) => void
    onFocus: () => void
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
    onClear: () => void
}

export const SearchInput = ({
    ref,
    searchTerm,
    activeOptionId,
    isResultVisible,
    onChange,
    onFocus,
    onKeyDown,
    onClear,
}: SearchInputProps) => {
    const handleChangeSearchTerm = (event: ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value)
    }

    return (
        <div className="relative z-40">
            <div className="absolute top-1/2 left-2 -translate-y-1/2 transform text-gray-300">
                <SearchIcon size={20} />
            </div>

            <input
                ref={ref}
                type="search"
                name="search"
                role="combobox"
                value={searchTerm}
                autoComplete="off"
                placeholder="Найти..."
                aria-label="Поиск"
                aria-expanded={isResultVisible}
                aria-controls={SEARCH_LISTBOX_ID}
                aria-activedescendant={activeOptionId}
                className={classNames(
                    'h-8.5 w-full rounded-lg bg-gray-700 px-9 text-sm text-gray-300 placeholder:text-gray-300 focus:bg-white focus:text-gray-950 focus:outline-none focus:placeholder:text-gray-950 [&::-webkit-search-cancel-button]:hidden',
                    isResultVisible ? 'bg-white text-gray-950 placeholder:text-gray-950' : null,
                )}
                onChange={handleChangeSearchTerm}
                onFocus={onFocus}
                onClick={onFocus}
                onKeyDown={onKeyDown}
            />

            {searchTerm.length > 0 ? (
                <button
                    type="button"
                    aria-label="Очистить поиск"
                    className="absolute top-1/2 right-2 -translate-y-1/2 transform cursor-pointer text-gray-300"
                    onClick={onClear}
                >
                    <XIcon size={20} />
                </button>
            ) : null}
        </div>
    )
}
