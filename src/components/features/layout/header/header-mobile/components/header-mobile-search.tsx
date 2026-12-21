import { Search } from '@/components/features/common/search/search'

import { HeaderMobilePanel } from './header-mobile-panel'

type HeaderMobileSearchProps = {
    onClose: () => void
}

export const HeaderMobileSearch = ({ onClose }: HeaderMobileSearchProps) => {
    return (
        <HeaderMobilePanel label="Поиск" onClose={onClose}>
            {/* The field is the first control, so the dialog focuses it. The bottom padding is under a long list of results */}
            <div className="wrapper flex items-start gap-x-4 pt-1.5 pb-6">
                <Search size="lg" onSelect={onClose} />

                <button
                    type="button"
                    className="h-11 cursor-pointer text-sm font-semibold text-gray-300"
                    onClick={onClose}
                >
                    Отмена
                </button>
            </div>
        </HeaderMobilePanel>
    )
}
