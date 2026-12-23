import { ChangeEvent, KeyboardEvent, Ref } from 'react'

import classNames from 'classnames'
import { SearchIcon, XIcon } from 'lucide-react'

export const SEARCH_LISTBOX_ID = 'search-listbox'

export type SearchSize = 'md' | 'lg'

// The dropdown panels sit under the field and wrap it, so the field looks part of them; the top padding is the field
export const SEARCH_PANEL_CLASS_NAMES: Record<SearchSize, string> = {
    md: 'absolute top-0 right-0 left-0 z-0 rounded-lg bg-white p-1 pt-10.5 shadow',
    lg: 'absolute top-0 right-0 left-0 z-0 rounded-lg bg-white p-1 pt-12.5 shadow',
}

// The large field of the mobile menu uses 16px text, which also keeps iOS from zooming in on focus
const INPUT_SIZE_CLASSES: Record<SearchSize, string> = {
    md: 'h-9 px-9 text-sm',
    lg: 'h-11 px-10 text-base',
}

const ICON_OFFSET_CLASSES: Record<SearchSize, { left: string; right: string }> = {
    md: { left: 'left-2', right: 'right-2' },
    lg: { left: 'left-3', right: 'right-3' },
}

type SearchInputProps = {
    ref: Ref<HTMLInputElement>
    searchTerm: string
    activeOptionId?: string
    size: SearchSize
    hasShortcut: boolean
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
    size,
    hasShortcut,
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
            <div
                className={classNames(
                    'absolute top-1/2 -translate-y-1/2 transform text-gray-300',
                    ICON_OFFSET_CLASSES[size].left,
                )}
            >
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
                    'peer w-full rounded-lg bg-gray-700 text-gray-300 placeholder:text-gray-300 focus:bg-white focus:text-gray-950 focus:outline-none focus:placeholder:text-gray-950 [&::-webkit-search-cancel-button]:hidden',
                    INPUT_SIZE_CLASSES[size],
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
                    className={classNames(
                        'absolute top-1/2 -translate-y-1/2 transform cursor-pointer text-gray-300',
                        ICON_OFFSET_CLASSES[size].right,
                    )}
                    onClick={onClear}
                >
                    <XIcon size={20} />
                </button>
            ) : null}

            {hasShortcut && searchTerm.length === 0 ? (
                <kbd
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-2 flex size-5 -translate-y-1/2 items-center justify-center rounded border border-gray-500 peer-focus:hidden pointer-coarse:hidden"
                >
                    {/* The «/» is drawn: as a character it sits off the center, differently in every font */}
                    <span className="h-2.5 w-px rotate-20 rounded-full bg-gray-300" />
                </kbd>
            ) : null}
        </div>
    )
}
