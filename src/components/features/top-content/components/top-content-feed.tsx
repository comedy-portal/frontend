'use client'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { EmptyMessage } from '@/components/ui/empty-message'
import { ContentType } from '@/utils/enums/common'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { GetTopContentResponse, GetTopContentTake } from '@/utils/redux/services/content/content.types'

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
        return (
            <EmptyMessage>
                Контент в&nbsp;этом топе пока отсутствует.
                <br />
                Попробуйте зайти позже или выберите другой топ.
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
