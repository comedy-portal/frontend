import { Layout } from '@/components/features/layout/layout/layout'
import { ParagraphsSkeleton } from '@/components/ui/paragraphs-skeleton'
import { Skeleton } from '@/components/ui/skeleton'
import { TOP_SPECIAL_NAV } from '@/utils/dict/top-special-nav'

import { TopContentFeedSkeleton } from './components/top-content-feed-skeleton'

export const TopContentPageSkeleton = () => {
    return (
        <Layout
            title="Топ спешлов"
            size="sm"
            nav={TOP_SPECIAL_NAV}
            sidebar={{
                component: (
                    <Skeleton>
                        <ParagraphsSkeleton linesQty={[4, 2]} />
                    </Skeleton>
                ),
                showOnMobile: true,
            }}
        >
            <TopContentFeedSkeleton />
        </Layout>
    )
}
