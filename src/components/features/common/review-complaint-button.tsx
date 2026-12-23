import { MessageCircleWarningIcon } from 'lucide-react'

import { ComplaintFormReview } from '@/components/features/dialogs/complaint/complaint-form-review'
import { useDialog } from '@/components/providers/dialog-provider'

type ReviewComplaintButtonProps = {
    reviewId: number
}

export const ReviewComplaintButton = ({ reviewId }: ReviewComplaintButtonProps) => {
    const dialog = useDialog()

    const handleOpenComplaintDialog = () => {
        dialog.open(<ComplaintFormReview reviewId={reviewId} />)
    }

    return (
        <button
            type="button"
            className="touch-area relative inline-flex cursor-pointer items-center gap-x-1 align-top text-xs text-gray-500 hover:text-red-500"
            onClick={handleOpenComplaintDialog}
        >
            <MessageCircleWarningIcon size={16} />
            Пожаловаться
        </button>
    )
}
