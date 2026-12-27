'use client'

import { Layout } from '@/components/features/layout/layout/layout'
import { useSettings } from '@/components/providers/settings-provider'
import { ParagraphsSkeleton } from '@/components/ui/paragraphs-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { buildTopSpecialNav } from '@/utils/helpers/top-specials'

import { TopContentFeedSkeleton } from './components/top-content-feed-skeleton'

export const TopContentPageSkeleton = () => {
    const settings = useSettings()

    return (
        <Layout
            title="Топ спешлов"
            size="sm"
            nav={buildTopSpecialNav(settings.topSpecials.years)}
            sidebar={{
                component: (
                    <Skeleton>
                        <ParagraphsSkeleton linesQty={[4, 2]} />
                    </Skeleton>
                ),
                shouldShowOnMobile: true,
            }}
        >
            <TopContentFeedSkeleton />
        </Layout>
    )
}
