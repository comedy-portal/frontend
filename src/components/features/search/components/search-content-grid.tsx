import { ContentBlock } from '@/components/features/common/content-block/content-block'
import { getAuthorDisplayNameForContent } from '@/utils/helpers/authors'
import { ContentEntity } from '@/utils/types/content'

type SearchContentGridProps = {
    items: ContentEntity[]
    isAuth: boolean
}

export const SearchContentGrid = ({ items, isAuth }: SearchContentGridProps) => {
    return (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map(item => (
                <ContentBlock
                    key={`search-content-item-${item.id}`}
                    content={item}
                    author={getAuthorDisplayNameForContent(item)}
                    isAuth={isAuth}
                />
            ))}
        </div>
    )
}
