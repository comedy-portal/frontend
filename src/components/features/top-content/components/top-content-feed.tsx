'use client'

import Link from 'next/link'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { EmptyMessage } from '@/components/ui/empty-message'
import { contentAPI } from '@/redux/services/content/content.api'
import { GetTopContentResponse, GetTopContentTake } from '@/redux/services/content/content.types'
import { ContentType } from '@/utils/enums/common'
import { DEFAULT_CONTENT_FILTERS, buildContentFiltersQueryString } from '@/utils/filters/content-filters'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { buildContentTypeUrl } from '@/utils/helpers/urls'

import { TopContentWatchedProgress } from './top-content-watched-progress'
import { TopContentWatchedProgressSkeleton } from './top-content-watched-progress-skeleton'

type TopContentFeedProps = {
    type: ContentType
    year?: number
    take: GetTopContentTake
    initialData: GetTopContentResponse
    isAuth: boolean
}

export const TopContentFeed = ({ type, year, take, initialData, isAuth }: TopContentFeedProps) => {
    const { data: queryData } = contentAPI.useGetTopContentQuery({ type, year, take })

    const topContent = queryData ?? initialData

    if (topContent.items.length === 0) {
        const catalogQuery = buildContentFiltersQueryString({
            ...DEFAULT_CONTENT_FILTERS,
            min_year: year,
            max_year: year,
        })

        return (
            <EmptyMessage>
                В&nbsp;этом топе пока пусто.
                <br />
                Выступление попадает сюда, когда его оценят несколько зрителей.{' '}
                <Link
                    href={catalogQuery ? `${buildContentTypeUrl(type)}?${catalogQuery}` : buildContentTypeUrl(type)}
                    className="link"
                >
                    Поставьте свои оценки
                </Link>
                , и&nbsp;топ начнёт собираться.
            </EmptyMessage>
        )
    }

    return (
        <div className="space-y-6">
            {isAuth && queryData ? (
                <TopContentWatchedProgress total={queryData.total} watchedCount={queryData.watchedCount} />
            ) : null}
            {isAuth && !queryData ? <TopContentWatchedProgressSkeleton /> : null}
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-3">
                {topContent.items.map((item, index) => (
                    <li key={`top-content-feed-item-${item.id}`}>
                        <ContentBlockRow
                            content={item}
                            position={index + 1}
                            author={getAuthorDisplayNameForContent(item)}
                            isAuth={isAuth}
                            shouldOpenInNewTab
                        />
                    </li>
                ))}
            </ol>
        </div>
    )
}
