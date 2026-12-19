'use client'

import { useEffect } from 'react'

import { usePathname } from 'next/navigation'

import { LayoutNav } from '@/components/features/layout/layout/components/layout-nav'
import { SearchTab, buildSearchTabPath } from '@/utils/helpers/urls'
import { addRecentSearch } from '@/utils/redux/features/user-slice'
import { useAppDispatch } from '@/utils/redux/hooks'

import { SearchPageForm } from './components/search-page-form'
import { useSearchPageQuery } from './hooks/use-search-page-query'

const SEARCH_TABS: { label: string; tab?: SearchTab }[] = [
    { label: 'Все' },
    { label: 'Контент', tab: 'content' },
    { label: 'Комики', tab: 'comedians' },
    { label: 'Группы', tab: 'groups' },
]

// The field and the tabs with the count of results in each of them
export const SearchPageHeader = () => {
    const dispatch = useAppDispatch()
    const pathname = usePathname()

    const { query, isQueryValid, content, comedians, groups } = useSearchPageQuery()

    const currentTab = SEARCH_TABS.find(({ tab }) => tab && pathname.endsWith(`/${tab}`))?.tab
    const totals: Record<SearchTab, number | undefined> = {
        content: content.currentData?.pages[0]?.total,
        comedians: comedians.currentData?.pages[0]?.total,
        groups: groups.currentData?.pages[0]?.total,
    }
    const allTotal = Object.values(totals).every(total => total !== undefined)
        ? Object.values(totals).reduce<number>((sum, total) => sum + (total ?? 0), 0)
        : undefined
    const navItems = SEARCH_TABS.map(({ label, tab }) => ({
        label,
        href: buildSearchTabPath(tab),
        count: isQueryValid ? (tab ? totals[tab] : allTotal) : undefined,
    }))

    // Every query opened on the page goes to the recent ones, whichever way it was opened
    useEffect(() => {
        if (isQueryValid) {
            dispatch(addRecentSearch(query))
        }
    }, [dispatch, isQueryValid, query])

    return (
        <div className="mb-8 space-y-6">
            <SearchPageForm key={`search-page-form-${query}`} initialQuery={query} tab={currentTab} />
            <LayoutNav items={navItems} query={new URLSearchParams({ query }).toString()} />
        </div>
    )
}
