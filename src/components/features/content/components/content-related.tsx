import Link from 'next/link'

import { ContentBlock } from '@/components/features/common/content-block/content-block'
import { HorizontalScroller } from '@/components/ui/horizontal-scroller'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { contentAPI } from '@/utils/redux/services/content/content.api'
import { ContentEntity } from '@/utils/types/content'

type ContentRelatedProps = {
    content: ContentEntity
    isAuth: boolean
}

// A secondary block at the end of the page: it appears only once there is something to show
export const ContentRelated = ({ content, isAuth }: ContentRelatedProps) => {
    const { data } = contentAPI.useGetRelatedContentQuery(content.id)

    if (!data || data.length === 0) {
        return null
    }

    const author = content.comedians.length > 1 ? undefined : getAuthorDisplayNameForContent(content)

    return (
        <section className="flex flex-col gap-y-6">
            <div className="flex items-center justify-between gap-x-4">
                <h2 className="text-2xl font-bold">Другие выступления</h2>
                {author ? (
                    <Link href={author.url} className="text-sm text-nowrap text-blue-500 hover:text-blue-700">
                        Все выступления
                    </Link>
                ) : null}
            </div>

            <HorizontalScroller className="grid auto-cols-[300px] grid-flow-col gap-3 overflow-x-auto">
                {data.map(item => (
                    <ContentBlock
                        key={`content-related-item-${item.id}`}
                        content={item}
                        author={getAuthorDisplayNameForContent(item)}
                        isAuth={isAuth}
                    />
                ))}
            </HorizontalScroller>
        </section>
    )
}
