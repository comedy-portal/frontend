import { MessageCircleWarningIcon } from 'lucide-react'

import { SignUp } from '@/components/features/auth/sign-up'
import { ComplaintFormReview } from '@/components/features/dialogs/complaint/complaint-form-review'
import { useDialog } from '@/components/providers/dialog-provider'

type ReviewComplaintButtonProps = {
    reviewId: number
    isAuth: boolean
}

// Only users can complain, so a guest is asked to sign in first
export const ReviewComplaintButton = ({ reviewId, isAuth }: ReviewComplaintButtonProps) => {
    const dialog = useDialog()

    const handleOpenComplaintDialog = () => {
        dialog.open(isAuth ? <ComplaintFormReview reviewId={reviewId} /> : <SignUp />)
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
