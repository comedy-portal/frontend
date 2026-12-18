import { ChangeEvent } from 'react'

import classNames from 'classnames'
import { SearchIcon, XIcon } from 'lucide-react'

type SearchInputProps = {
    searchTerm: string
    isResultVisible: boolean
    onChange: (value: string) => void
    onClick: () => void
    onClear: () => void
}

export const SearchInput = ({ searchTerm, isResultVisible, onChange, onClick, onClear }: SearchInputProps) => {
    const handleChangeSearchTerm = (event: ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value)
    }

    return (
        <div className="relative z-40">
            <div className="absolute top-1/2 left-2 -translate-y-1/2 transform text-gray-300">
                <SearchIcon size={20} />
            </div>

            <input
                type="search"
                name="search"
                value={searchTerm}
                autoComplete="off"
                placeholder="Найти..."
                aria-label="Поиск"
                className={classNames(
                    'h-8.5 w-full rounded-lg bg-gray-700 px-9 text-sm text-gray-300 placeholder:text-gray-300 focus:bg-white focus:text-gray-950 focus:outline-none focus:placeholder:text-gray-950 [&::-webkit-search-cancel-button]:hidden',
                    isResultVisible ? 'bg-white text-gray-950 placeholder:text-gray-950' : null,
                )}
                onChange={handleChangeSearchTerm}
                onClick={onClick}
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
