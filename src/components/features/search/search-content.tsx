'use client'

import { ContentEntity } from '@/utils/types/content'

import { SearchContentGrid } from './components/search-content-grid'
import { SearchSkeleton } from './components/search-skeleton'
import { SearchTabFeed } from './components/search-tab-feed'
import { useSearchPageQuery } from './hooks/use-search-page-query'

type SearchContentProps = {
    isAuth: boolean
}

export const SearchContent = ({ isAuth }: SearchContentProps) => {
    const { query, isQueryValid, content } = useSearchPageQuery()

    const renderContentItems = (items: ContentEntity[]) => {
        return <SearchContentGrid items={items} isAuth={isAuth} />
    }

    return (
        <SearchTabFeed
            query={query}
            result={content}
            skeleton={<SearchSkeleton type="content" qty={8} />}
            renderItems={renderContentItems}
            isQueryValid={isQueryValid}
            isAuth={isAuth}
        />
    )
}
