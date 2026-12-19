import { ComedianBlock } from '@/components/features/common/comedian-block/comedian-block'
import { ComedianBase, GroupBase } from '@/utils/types/common'

type SearchAuthorsGridProps = { items: ComedianBase[]; type: 'comedians' } | { items: GroupBase[]; type: 'groups' }

export const SearchAuthorsGrid = ({ items, type }: SearchAuthorsGridProps) => {
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {items.map(item => (
                <ComedianBlock
                    key={`search-${type}-item-${item.slug}`}
                    slug={item.slug}
                    name={item.name}
                    surname={'surname' in item ? item.surname : undefined}
                    type={type}
                    isAgent={'isAgent' in item ? item.isAgent : undefined}
                />
            ))}
        </div>
    )
}
