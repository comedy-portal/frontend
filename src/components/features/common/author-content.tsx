import { ReactNode } from 'react'

import { ContentBlockRow } from '@/components/features/common/content-block/content-block-row'
import { EmptyMessage } from '@/components/ui/empty-message'
import { ContentPreview } from '@/utils/types/content'

type AuthorContentProps = {
    content: ContentPreview[] | null
    emptyMessage: ReactNode
    isAuth: boolean
}

export const AuthorContent = ({ content, emptyMessage, isAuth }: AuthorContentProps) => {
    if (!content || content.length === 0) {
        return <EmptyMessage>{emptyMessage}</EmptyMessage>
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:block lg:space-y-3">
            {content.map(item => (
                <ContentBlockRow key={`author-content-item-${item.id}`} content={item} isAuth={isAuth} />
            ))}
        </div>
    )
}
