'use client'

import { SearchGroup } from '@/utils/types/search'

import { SearchAuthorsGrid } from './components/search-authors-grid'
import { SearchSkeleton } from './components/search-skeleton'
import { SearchTabFeed } from './components/search-tab-feed'
import { useSearchPageQuery } from './hooks/use-search-page-query'

type SearchGroupsProps = {
    isAuth: boolean
}

export const SearchGroups = ({ isAuth }: SearchGroupsProps) => {
    const { query, isQueryValid, groups } = useSearchPageQuery()

    const renderGroupItems = (items: SearchGroup[]) => {
        return <SearchAuthorsGrid items={items} type="groups" isAuth={isAuth} />
    }

    return (
        <SearchTabFeed
            query={query}
            result={groups}
            skeleton={<SearchSkeleton type="authors" qty={10} />}
            renderItems={renderGroupItems}
            isQueryValid={isQueryValid}
            isAuth={isAuth}
        />
    )
}
