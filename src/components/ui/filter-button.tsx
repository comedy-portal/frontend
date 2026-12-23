import { ReactNode } from 'react'

import { ListFilterIcon } from 'lucide-react'

import { useDialog } from '@/components/providers/dialog-provider'

type FilterButtonProps = {
    filterComponent: ReactNode
    isActive: boolean
}

export const FilterButton = ({ filterComponent, isActive }: FilterButtonProps) => {
    const dialog = useDialog()

    const handleOpenFilterDialog = () => {
        dialog.open(filterComponent)
    }

    return (
        <button
            type="button"
            className="touch-area relative flex cursor-pointer items-center gap-x-1.5 text-gray-700 hover:text-gray-950"
            onClick={handleOpenFilterDialog}
        >
            <div className="relative">
                <ListFilterIcon />
                {isActive ? (
                    <div className="absolute -top-0.5 -right-1 size-3 rounded-full border-2 border-white bg-red-500" />
                ) : null}
            </div>
            Фильтр
        </button>
    )
}
