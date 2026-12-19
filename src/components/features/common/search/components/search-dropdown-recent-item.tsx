import classNames from 'classnames'
import { HistoryIcon, XIcon } from 'lucide-react'

import Link from 'next/link'

import { buildSearchUrl } from '@/utils/helpers/urls'

type SearchDropdownRecentItemProps = {
    optionId: string
    search: string
    isActive: boolean
    onSelect: () => void
    onRemove: (search: string) => void
}

export const SearchDropdownRecentItem = ({
    optionId,
    search,
    isActive,
    onSelect,
    onRemove,
}: SearchDropdownRecentItemProps) => {
    const handleRemoveSearch = () => {
        onRemove(search)
    }

    return (
        <div className={classNames('flex items-center rounded-lg hover:bg-gray-100', isActive ? 'bg-gray-100' : null)}>
            <Link
                id={optionId}
                href={buildSearchUrl(search)}
                role="option"
                aria-selected={isActive}
                className="flex min-w-0 flex-1 items-center gap-x-3 p-2 text-sm"
                onClick={onSelect}
            >
                <HistoryIcon size={16} className="shrink-0 text-gray-400" />
                <span className="line-clamp-1">{search}</span>
            </Link>
            <button
                type="button"
                aria-label={`Удалить запрос «${search}»`}
                className="cursor-pointer p-2 text-gray-300 hover:text-gray-500"
                onClick={handleRemoveSearch}
            >
                <XIcon size={16} />
            </button>
        </div>
    )
}
