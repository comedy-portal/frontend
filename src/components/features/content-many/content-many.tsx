import { Suspense } from 'react'

import { ContentType } from '@/utils/enums/common'

import { ContentManyControls } from './components/content-many-controls/content-many-controls'
import { ContentManyFeed } from './components/content-many-feed'
import { ContentManyFeedSkeleton } from './components/content-many-feed-skeleton'

type ContentManyProps = {
    currentYear: number
    type?: ContentType
    isAuth: boolean
}

// The filters live in the search params, which are read inside a Suspense boundary
export const ContentMany = ({ currentYear, type, isAuth }: ContentManyProps) => {
    return (
        <Suspense fallback={<ContentManyFeedSkeleton />}>
            <div className="space-y-6">
                <ContentManyControls currentYear={currentYear} />
                <ContentManyFeed type={type} isAuth={isAuth} />
            </div>
        </Suspense>
    )
}
