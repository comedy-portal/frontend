'use client'

import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { ContentEmptyMessage } from '@/components/features/common/content-empty-message'
import { CommonError } from '@/components/ui/common-error'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/redux/services/cache'
import { groupsAPI } from '@/redux/services/groups/groups.api'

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
            <ContentEmptyMessage
                hint="Если знаете группу, которую можно сюда добавить,"
                linkDetails=" на её выступление"
                isAuth={isAuth}
            >
                Групп на&nbsp;сайте пока нет.
            </ContentEmptyMessage>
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
