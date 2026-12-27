import classNames from 'classnames'

import Link from 'next/link'

import { messages } from '@/messages'
import { formatComedianName } from '@/utils/helpers/authors'
import { buildComedianUrl, buildGroupUrl, buildSearchUrl } from '@/utils/helpers/urls'
import { SearchResult } from '@/utils/types/search'

import { buildSearchOptionId } from '../utils/search-options'
import { SearchDropdownAuthorItem } from './search-dropdown-author-item'
import { SearchDropdownContentItem } from './search-dropdown-content-item'
import { SearchDropdownSection } from './search-dropdown-section'
import { SearchDropdownSkeleton } from './search-dropdown-skeleton'
import { SEARCH_LISTBOX_ID } from './search-input'

type SearchDropdownProps = {
    query: string
    result: SearchResult | undefined
    activeOptionId?: string
    panelClassName: string
    isError: boolean
    onSelect: () => void
}

export const SearchDropdown = ({
    query,
    result,
    activeOptionId,
    panelClassName,
    isError,
    onSelect,
}: SearchDropdownProps) => {
    if (isError) {
        return (
            <div className={classNames(panelClassName, 'px-3 pb-3 text-sm text-red-500')}>
                {messages.COMMON_ERROR_MESSAGE}
            </div>
        )
    }

    if (!result) {
        return (
            <div className={panelClassName}>
                <SearchDropdownSkeleton />
            </div>
        )
    }

    const { content, comedians, groups } = result

    if (content.total === 0 && comedians.total === 0 && groups.total === 0) {
        return (
            <div className={classNames(panelClassName, 'px-3 pb-3 text-center text-sm text-gray-500')}>
                Ничего не&nbsp;найдено
            </div>
        )
    }

    return (
        <div id={SEARCH_LISTBOX_ID} role="listbox" aria-label="Результаты поиска" className={panelClassName}>
            {content.total > 0 ? (
                <SearchDropdownSection title="Контент" total={content.total}>
                    {content.items.map(item => (
                        <SearchDropdownContentItem
                            key={`search-dropdown-content-${item.id}`}
                            content={item}
                            isActive={activeOptionId === buildSearchOptionId(`content-${item.id}`)}
                            onSelect={onSelect}
                        />
                    ))}
                </SearchDropdownSection>
            ) : null}

            {comedians.total > 0 ? (
                <SearchDropdownSection title="Комики" total={comedians.total}>
                    {comedians.items.map(item => (
                        <SearchDropdownAuthorItem
                            key={`search-dropdown-comedian-${item.slug}`}
                            optionId={buildSearchOptionId(`comedian-${item.slug}`)}
                            name={formatComedianName(item)}
                            slug={item.slug}
                            href={buildComedianUrl(item.slug)}
                            category="comedians"
                            isActive={activeOptionId === buildSearchOptionId(`comedian-${item.slug}`)}
                            onSelect={onSelect}
                        />
                    ))}
                </SearchDropdownSection>
            ) : null}

            {groups.total > 0 ? (
                <SearchDropdownSection title="Группы" total={groups.total}>
                    {groups.items.map(item => (
                        <SearchDropdownAuthorItem
                            key={`search-dropdown-group-${item.slug}`}
                            optionId={buildSearchOptionId(`group-${item.slug}`)}
                            name={item.name}
                            slug={item.slug}
                            href={buildGroupUrl(item.slug)}
                            category="groups"
                            isActive={activeOptionId === buildSearchOptionId(`group-${item.slug}`)}
                            onSelect={onSelect}
                        />
                    ))}
                </SearchDropdownSection>
            ) : null}

            <hr className="mx-2 my-1 border-gray-100" />

            <Link
                id={buildSearchOptionId('all')}
                href={buildSearchUrl(query)}
                role="option"
                aria-selected={activeOptionId === buildSearchOptionId('all')}
                className={classNames(
                    'block rounded-lg p-2 text-sm text-blue-500 hover:bg-gray-100 hover:text-blue-700',
                    activeOptionId === buildSearchOptionId('all') ? 'bg-gray-100' : null,
                )}
                onClick={onSelect}
            >
                Все результаты
            </Link>
        </div>
    )
}
