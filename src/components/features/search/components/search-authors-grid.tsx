import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { SearchComedian, SearchGroup } from '@/utils/types/search'

type SearchAuthorsGridProps = (
    { items: SearchComedian[]; type: 'comedians' } | { items: SearchGroup[]; type: 'groups' }
) & {
    isAuth: boolean
}

export const SearchAuthorsGrid = ({ items, type, isAuth }: SearchAuthorsGridProps) => {
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {items.map(item => {
                const isComedian = 'surname' in item
                const subscriptions = isComedian ? item.comedianSubscriptions : item.groupSubscriptions

                return (
                    <ComedianBlock
                        key={`search-${type}-item-${item.slug}`}
                        id={item.id}
                        slug={item.slug}
                        name={item.name}
                        surname={isComedian ? item.surname : undefined}
                        type={type}
                        isAgent={isComedian ? item.isAgent : undefined}
                        isAuth={isAuth}
                        isSubscribed={(subscriptions?.length ?? 0) > 0}
                    />
                )
            })}
        </div>
    )
}
