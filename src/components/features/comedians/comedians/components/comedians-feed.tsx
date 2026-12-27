'use client'

import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { ContentEmptyMessage } from '@/components/features/common/content-empty-message'
import { CommonError } from '@/components/ui/common-error'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/redux/services/cache'
import { comediansAPI } from '@/redux/services/comedians/comedians.api'

import { ComediansFeedSkeleton } from './comedians-feed-skeleton'

type ComediansFeedProps = {
    isAuth: boolean
}

export const ComediansFeed = ({ isAuth }: ComediansFeedProps) => {
    const { currentData, hasNextPage, isFetchingNextPage, isError, fetchNextPage } =
        comediansAPI.useGetComediansInfiniteQuery({})

    const items = getLoadedItems(currentData)

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError) {
        return <CommonError />
    }

    if (!items) {
        return <ComediansFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <ContentEmptyMessage
                hint="Если знаете комика, которого можно сюда добавить,"
                linkDetails=" на его выступление"
                isAuth={isAuth}
            >
                Комиков на&nbsp;сайте пока нет.
            </ContentEmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
                {items.map(item => (
                    <ComedianBlock
                        key={`comedians-feed-item-${item.slug}`}
                        id={item.id}
                        slug={item.slug}
                        name={item.name}
                        surname={item.surname}
                        type="comedians"
                        isAgent={item.isAgent}
                        isAuth={isAuth}
                        isSubscribed={(item.comedianSubscriptions?.length ?? 0) > 0}
                        shouldOpenInNewTab
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
