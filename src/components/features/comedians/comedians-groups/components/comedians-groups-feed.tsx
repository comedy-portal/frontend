'use client'

import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/utils/redux/services/cache'
import { groupsAPI } from '@/utils/redux/services/groups/groups.api'

import { ComediansGroupsFeedSkeleton } from './comedians-groups-feed-skeleton'

type ComediansGroupsFeedProps = {
    isAuth: boolean
}

export const ComediansGroupsFeed = ({ isAuth }: ComediansGroupsFeedProps) => {
    const { currentData, hasNextPage, isFetchingNextPage, isError, fetchNextPage } =
        groupsAPI.useGetGroupsInfiniteQuery({})

    const items = getLoadedItems(currentData)

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError) {
        return <CommonError />
    }

    if (!items) {
        return <ComediansGroupsFeedSkeleton />
    }

    if (items.length === 0) {
        return (
            <EmptyMessage>
                Контент в&nbsp;этой категории пока отсутствует.
                <br />
                Попробуйте выбрать другую категорию или зайдите позже.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
                {items.map(item => (
                    <ComedianBlock
                        key={`comedians-groups-feed-item-${item.slug}`}
                        id={item.id}
                        slug={item.slug}
                        name={item.name}
                        type="groups"
                        isAuth={isAuth}
                        isSubscribed={(item.groupSubscriptions?.length ?? 0) > 0}
                        shouldOpenInNewTab
                    />
                ))}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
