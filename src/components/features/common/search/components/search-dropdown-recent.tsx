import { buildSearchOptionId } from '../utils/search-options'
import { SearchDropdownRecentItem } from './search-dropdown-recent-item'
import { SEARCH_LISTBOX_ID } from './search-input'

type SearchDropdownRecentProps = {
    searches: string[]
    activeOptionId?: string
    panelClassName: string
    onSelect: () => void
    onRemove: (search: string) => void
    onClear: () => void
}

// Recent queries of this browser, shown while the field is empty
export const SearchDropdownRecent = ({
    searches,
    activeOptionId,
    panelClassName,
    onSelect,
    onRemove,
    onClear,
}: SearchDropdownRecentProps) => {
    return (
        <div className={panelClassName}>
            <div className="flex items-baseline justify-between gap-x-2 p-2 text-sm text-gray-500">
                <span>Недавние запросы</span>
                <button type="button" className="cursor-pointer text-xs hover:text-gray-950" onClick={onClear}>
                    Очистить
                </button>
            </div>

            <div id={SEARCH_LISTBOX_ID} role="listbox" aria-label="Недавние запросы">
                {searches.map((search, index) => (
                    <SearchDropdownRecentItem
                        key={`search-dropdown-recent-${search}`}
                        optionId={buildSearchOptionId(`recent-${index}`)}
                        search={search}
                        isActive={activeOptionId === buildSearchOptionId(`recent-${index}`)}
                        onSelect={onSelect}
                        onRemove={onRemove}
                    />
                ))}
            </div>
        </div>
    )
}
