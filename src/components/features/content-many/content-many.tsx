import { Suspense } from 'react'

import { ListControlsSkeleton } from '@/components/features/common/list-controls-skeleton'
import { ContentType } from '@/utils/enums/common'

import { ContentManyControls } from './components/content-many-controls/content-many-controls'
import { ContentManyFeed } from './components/content-many-feed'
import { ContentManyFeedSkeleton } from './components/content-many-feed-skeleton'

type ContentManyProps = {
    currentYear: number
    type?: ContentType
    isAuth: boolean
}

export const ContentMany = ({ currentYear, type, isAuth }: ContentManyProps) => {
    return (
        <Suspense
            fallback={
                <div className="space-y-6">
                    <ListControlsSkeleton hasRandomPick />
                    <ContentManyFeedSkeleton />
                </div>
            }
        >
            <div className="space-y-6">
                <ContentManyControls currentYear={currentYear} type={type} isAuth={isAuth} />
                <ContentManyFeed type={type} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
