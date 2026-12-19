'use client'

import { ComedianBase } from '@/utils/types/common'

import { SearchAuthorsGrid } from './components/search-authors-grid'
import { SearchSkeleton } from './components/search-skeleton'
import { SearchTabFeed } from './components/search-tab-feed'
import { useSearchPageQuery } from './hooks/use-search-page-query'

type SearchComediansProps = {
    isAuth: boolean
}

export const SearchComedians = ({ isAuth }: SearchComediansProps) => {
    const { query, isQueryValid, comedians } = useSearchPageQuery()

    const renderComedianItems = (items: ComedianBase[]) => {
        return <SearchAuthorsGrid items={items} type="comedians" />
    }

    return (
        <SearchTabFeed
            query={query}
            result={comedians}
            skeleton={<SearchSkeleton type="authors" qty={10} />}
            isQueryValid={isQueryValid}
            isAuth={isAuth}
            renderItems={renderComedianItems}
        />
    )
}
