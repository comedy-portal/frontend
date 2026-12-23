'use client'

import { SearchComedian } from '@/utils/types/search'

import { SearchAuthorsGrid } from './components/search-authors-grid'
import { SearchSkeleton } from './components/search-skeleton'
import { SearchTabFeed } from './components/search-tab-feed'
import { useSearchPageQuery } from './hooks/use-search-page-query'

type SearchComediansProps = {
    isAuth: boolean
}

export const SearchComedians = ({ isAuth }: SearchComediansProps) => {
    const { query, isQueryValid, comedians } = useSearchPageQuery()

    const renderComedianItems = (items: SearchComedian[]) => {
        return <SearchAuthorsGrid items={items} type="comedians" isAuth={isAuth} />
    }

    return (
        <SearchTabFeed
            query={query}
            result={comedians}
            skeleton={<SearchSkeleton type="authors" qty={10} />}
            renderItems={renderComedianItems}
            isQueryValid={isQueryValid}
            isAuth={isAuth}
        />
    )
}
