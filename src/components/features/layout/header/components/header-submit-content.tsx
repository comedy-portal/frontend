import { PlusCircleIcon } from 'lucide-react'

import { useOpenContentSubmit } from '@/utils/hooks/use-open-content-submit'

type HeaderSubmitContentProps = {
    isAuth: boolean
    onNavigate?: () => void
}

export const HeaderSubmitContent = ({ isAuth, onNavigate }: HeaderSubmitContentProps) => {
    const openContentSubmit = useOpenContentSubmit(isAuth)

    const handleOpenContentSubmit = () => {
        onNavigate?.()
        openContentSubmit()
    }

    return (
        <button
            type="button"
            aria-label="Предложить контент"
            className="cursor-pointer px-2 text-left font-semibold text-gray-300 hover:text-white lg:flex-none lg:px-0"
            onClick={handleOpenContentSubmit}
        >
            <span className="flex items-center justify-between lg:hidden">
                Предложить контент
                <span className="text-gray-700">
                    <PlusCircleIcon size={20} />
                </span>
            </span>

            <span className="hidden lg:block">
                <PlusCircleIcon />
            </span>
        </button>
    )
}
