import { PlusCircleIcon } from 'lucide-react'

import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type HeaderMobileMenuSubmitContentProps = {
    isAuth: boolean
    onClose: () => void
}

export const HeaderMobileMenuSubmitContent = ({ isAuth, onClose }: HeaderMobileMenuSubmitContentProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()

    const handleOpenContentSubmitDialog = () => {
        onClose()
        openContentSubmitDialog(isAuth)
    }

    return (
        <button
            type="button"
            className="flex cursor-pointer items-center justify-between px-2 font-semibold hover:text-white"
            onClick={handleOpenContentSubmitDialog}
        >
            Предложить контент
            <span className="text-gray-700">
                <PlusCircleIcon size={20} />
            </span>
        </button>
    )
}
