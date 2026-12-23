'use client'

import { CommonError } from '@/components/ui/common-error'
import { buildSearchUrl } from '@/utils/helpers/urls'

import { SearchAuthorsGrid } from './components/search-authors-grid'
import { SearchContentGrid } from './components/search-content-grid'
import { SearchEmpty } from './components/search-empty'
import { SearchSection } from './components/search-section'
import { SearchSkeleton } from './components/search-skeleton'
import { useSearchPageQuery } from './hooks/use-search-page-query'

// One row of every type at the widest layout; the rest is on the tabs
const CONTENT_PREVIEW_QTY = 4
const AUTHORS_PREVIEW_QTY = 5

type SearchAllProps = {
    isAuth: boolean
}

export const SearchAll = ({ isAuth }: SearchAllProps) => {
    const { query, isQueryValid, content, comedians, groups } = useSearchPageQuery()

    const contentPage = content.currentData?.pages[0]
    const comediansPage = comedians.currentData?.pages[0]
    const groupsPage = groups.currentData?.pages[0]

    if (!isQueryValid) {
        return <SearchEmpty query={query} isQueryValid={false} isAuth={isAuth} />
    }

    if (content.isError || comedians.isError || groups.isError) {
        return <CommonError />
    }

    if (!contentPage || !comediansPage || !groupsPage) {
        return (
            <div className="flex flex-col gap-y-12">
                <SearchSkeleton type="content" qty={CONTENT_PREVIEW_QTY} />
                <SearchSkeleton type="authors" qty={AUTHORS_PREVIEW_QTY} />
            </div>
        )
    }

    if (contentPage.total === 0 && comediansPage.total === 0 && groupsPage.total === 0) {
        return <SearchEmpty query={query} isQueryValid isAuth={isAuth} />
    }

    return (
        <div className="flex flex-col gap-y-12">
            {contentPage.total > 0 ? (
                <SearchSection
                    title="Контент"
                    total={contentPage.total}
                    moreHref={contentPage.total > CONTENT_PREVIEW_QTY ? buildSearchUrl(query, 'content') : undefined}
                >
                    <SearchContentGrid items={contentPage.items.slice(0, CONTENT_PREVIEW_QTY)} isAuth={isAuth} />
                </SearchSection>
            ) : null}

            {comediansPage.total > 0 ? (
                <SearchSection
                    title="Комики"
                    total={comediansPage.total}
                    moreHref={
                        comediansPage.total > AUTHORS_PREVIEW_QTY ? buildSearchUrl(query, 'comedians') : undefined
                    }
                >
                    <SearchAuthorsGrid
                        items={comediansPage.items.slice(0, AUTHORS_PREVIEW_QTY)}
                        type="comedians"
                        isAuth={isAuth}
                    />
                </SearchSection>
            ) : null}

            {groupsPage.total > 0 ? (
                <SearchSection
                    title="Группы"
                    total={groupsPage.total}
                    moreHref={groupsPage.total > AUTHORS_PREVIEW_QTY ? buildSearchUrl(query, 'groups') : undefined}
                >
                    <SearchAuthorsGrid
                        items={groupsPage.items.slice(0, AUTHORS_PREVIEW_QTY)}
                        type="groups"
                        isAuth={isAuth}
                    />
                </SearchSection>
            ) : null}
        </div>
    )
}
