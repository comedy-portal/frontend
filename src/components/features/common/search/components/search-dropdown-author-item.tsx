import classNames from 'classnames'

import Link from 'next/link'

import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { AssetCategory, assetsUrlBuilder } from '@/utils/helpers/assets-url-builder'

type SearchDropdownAuthorItemProps = {
    optionId: string
    name: string
    slug: string
    href: string
    category: AssetCategory
    isActive: boolean
    onSelect: () => void
}

export const SearchDropdownAuthorItem = ({
    optionId,
    name,
    slug,
    href,
    category,
    isActive,
    onSelect,
}: SearchDropdownAuthorItemProps) => {
    return (
        <Link
            id={optionId}
            href={href}
            role="option"
            aria-selected={isActive}
            className={classNames(
                'flex items-center gap-x-3 rounded-lg p-2 hover:bg-gray-100',
                isActive ? 'bg-gray-100' : null,
            )}
            onClick={onSelect}
        >
            <ImageWithFallback
                src={assetsUrlBuilder(category, `${slug}.jpg`)}
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover"
            />
            <span className="line-clamp-1 text-sm font-semibold">{name}</span>
        </Link>
    )
}
