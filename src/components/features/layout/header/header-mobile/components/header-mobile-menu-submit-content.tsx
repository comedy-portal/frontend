import { PlusCircleIcon } from 'lucide-react'

import { useOpenContentSubmit } from '@/utils/hooks/use-open-content-submit'

type HeaderMobileMenuSubmitContentProps = {
    isAuth: boolean
    onClose: () => void
}

export const HeaderMobileMenuSubmitContent = ({ isAuth, onClose }: HeaderMobileMenuSubmitContentProps) => {
    const openContentSubmit = useOpenContentSubmit(isAuth)

    const handleOpenContentSubmit = () => {
        onClose()
        openContentSubmit()
    }

    return (
        <button
            type="button"
            className="flex cursor-pointer items-center justify-between px-2 font-semibold hover:text-white"
            onClick={handleOpenContentSubmit}
        >
            Предложить контент
            <span className="text-gray-700">
                <PlusCircleIcon size={20} />
            </span>
        </button>
    )
}
