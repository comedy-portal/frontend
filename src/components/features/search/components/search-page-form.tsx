import { ChangeEvent, FormEvent, useRef, useState } from 'react'

import { SearchIcon, XIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { SearchTab, buildSearchUrl } from '@/utils/helpers/urls'

import { SearchPageRecent } from './search-page-recent'

type SearchPageFormProps = {
    initialQuery: string
    tab?: SearchTab
}

// Remounted with every new query, so the field always shows the query of the page
export const SearchPageForm = ({ initialQuery, tab }: SearchPageFormProps) => {
    const router = useRouter()
    const inputRef = useRef<HTMLInputElement>(null)

    const [searchTerm, setSearchTerm] = useState(initialQuery)

    const handleChangeSearchTerm = (event: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value)
    }

    const handleClearSearchTerm = () => {
        setSearchTerm('')
        inputRef.current?.focus()
    }

    // Opening the query the page already shows does not remount the form, so the field is filled here
    const handleSelectRecentSearch = (search: string) => {
        setSearchTerm(search)
    }

    const handleSubmitSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        router.replace(buildSearchUrl(searchTerm.trim(), tab))
    }

    return (
        <div className="flex flex-col gap-y-4">
            <form role="search" className="relative" onSubmit={handleSubmitSearch}>
                <SearchIcon size={20} className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
                <input
                    ref={inputRef}
                    type="search"
                    name="query"
                    value={searchTerm}
                    autoComplete="off"
                    placeholder="Выступление, комик или группа"
                    aria-label="Поиск"
                    className="h-12 w-full rounded-lg border border-gray-300 bg-white pr-12 pl-12 hover:border-gray-400 focus:border-gray-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                    onChange={handleChangeSearchTerm}
                />

                {searchTerm.length > 0 ? (
                    <button
                        type="button"
                        aria-label="Очистить поиск"
                        className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-gray-300 hover:text-gray-500"
                        onClick={handleClearSearchTerm}
                    >
                        <XIcon size={20} />
                    </button>
                ) : null}
            </form>

            {searchTerm.trim() === '' ? <SearchPageRecent tab={tab} onSelect={handleSelectRecentSearch} /> : null}
        </div>
    )
}
