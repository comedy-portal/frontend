'use client'

import { MessageCircleWarningIcon } from 'lucide-react'

import { ComplaintFormReview } from '@/components/features/dialogs/complaint/complaint-form-review'
import { useDialog } from '@/components/providers/dialog-provider'

type ContentReviewsFeedItemComplaintProps = {
    reviewId: number
}

export const ContentReviewsFeedItemComplaint = ({ reviewId }: ContentReviewsFeedItemComplaintProps) => {
    const dialog = useDialog()

    const handleOpenComplaintDialog = () => {
        dialog.open(<ComplaintFormReview reviewId={reviewId} />)
    }

    return (
        <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-x-1 align-top text-xs text-gray-500 hover:text-red-500"
            onClick={handleOpenComplaintDialog}
        >
            <MessageCircleWarningIcon size={16} />
            Пожаловаться
        </button>
    )
}
