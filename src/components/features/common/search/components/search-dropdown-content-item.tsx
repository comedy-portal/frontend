import classNames from 'classnames'

import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { Rating } from '@/components/ui/rating'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { getContentTypeLabel } from '@/utils/helpers/content-types'
import { buildContentUrl } from '@/utils/helpers/urls'
import { SearchContentItem } from '@/utils/types/search'

import { buildSearchOptionId } from '../utils/search-options'

type SearchDropdownContentItemProps = {
    content: SearchContentItem
    isActive: boolean
    onSelect: () => void
}

// The author tells why the content matched when the query is a comedian's name
export const SearchDropdownContentItem = ({ content, isActive, onSelect }: SearchDropdownContentItemProps) => {
    const author = getAuthorDisplayNameForContent(content)
    const info = [getContentTypeLabel(content.type), content.year, author?.name].filter(Boolean).join(' / ')

    return (
        <Link
            id={buildSearchOptionId(`content-${content.id}`)}
            href={buildContentUrl(content.type, content.id)}
            role="option"
            aria-selected={isActive}
            className={classNames(
                'flex items-center gap-x-3 rounded-lg p-2 hover:bg-gray-100',
                isActive ? 'bg-gray-100' : null,
            )}
            onClick={onSelect}
        >
            <ImageWithFallback
                src={content.contentImages[0]?.url ?? ''}
                alt=""
                width={64}
                height={36}
                className="aspect-video h-9 w-auto shrink-0 rounded-md object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col">
                <span className="line-clamp-1 text-sm font-semibold">{content.name}</span>
                <span className="line-clamp-1 text-xs text-gray-500">{info}</span>
            </div>
            <Rating value={content.rating?.avgRating ?? 0} className="size-8 shrink-0 text-sm" />
        </Link>
    )
}
