import { ReactNode } from 'react'

import { CommonError } from '@/components/ui/common-error'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/utils/redux/services/cache'
import { PaginatedResponse } from '@/utils/types/common'

import { SearchEmpty } from './search-empty'

// The part of an infinite query result the feed uses
type SearchTabResult<T> = {
    currentData?: { pages: PaginatedResponse<T>[] }
    hasNextPage: boolean
    isFetchingNextPage: boolean
    isError: boolean
    fetchNextPage: () => unknown
}

type SearchTabFeedProps<T> = {
    query: string
    result: SearchTabResult<T>
    skeleton: ReactNode
    isQueryValid: boolean
    isAuth: boolean
    renderItems: (items: T[]) => ReactNode
}

// One type of results on its tab, with «Показать ещё»
export const SearchTabFeed = <T,>({
    query,
    result,
    skeleton,
    isQueryValid,
    isAuth,
    renderItems,
}: SearchTabFeedProps<T>) => {
    const items = getLoadedItems(result.currentData)

    const handleLoadMore = () => {
        void result.fetchNextPage()
    }

    if (!isQueryValid) {
        return <SearchEmpty query={query} isQueryValid={false} isAuth={isAuth} />
    }

    if (result.isError) {
        return <CommonError />
    }

    if (!items) {
        return skeleton
    }

    if (items.length === 0) {
        return <SearchEmpty query={query} isQueryValid isAuth={isAuth} />
    }

    return (
        <div className="flex flex-col gap-y-12">
            {renderItems(items)}
            {result.hasNextPage ? <LoadMore isLoading={result.isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
