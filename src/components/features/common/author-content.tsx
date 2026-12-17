import { ReactNode } from 'react'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { EmptyMessage } from '@/components/ui/empty-message'
import { IComedian } from '@/utils/types/comedian'

type AuthorContentProps = {
    content: IComedian['content']
    emptyMessage: ReactNode
    isAuth: boolean
}

// The videos on a comedian or group page
export const AuthorContent = ({ content, emptyMessage, isAuth }: AuthorContentProps) => {
    if (!content || content.length === 0) {
        return <EmptyMessage>{emptyMessage}</EmptyMessage>
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-3">
            {content.map(item => (
                <ContentBlockRow
                    key={`author-content-item-${item.id}`}
                    id={item.id}
                    name={item.name}
                    description={item.metaInfo?.description}
                    type={item.type}
                    year={item.year}
                    duration={item.duration}
                    avgRating={item.rating.avgRating}
                    myRating={item.reviews?.[0]?.mark}
                    imageUrl={item.contentImages[0]?.url}
                    isInWatchlist={(item.watchlists?.length ?? 0) > 0}
                    isAuth={isAuth}
                />
            ))}
        </div>
    )
}
