import { SquarePenIcon, TrashIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { messages } from '@/messages'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

type UserReviewsFeedItemControlsProps = {
    id: number
    contentId: number
}

export const UserReviewsFeedItemControls = ({ id, contentId }: UserReviewsFeedItemControlsProps) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [deleteReview] = reviewsAPI.useDeleteReviewMutation()

    const handleDeleteReview = async () => {
        try {
            await deleteReview({ id, contentId }).unwrap()
            router.refresh()
            dialog.close()
        } catch (error) {
            console.error('Failed to delete the review', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    const handleOpenReviewUpdateDialog = () => {
        dialog.open(<ReviewUpdate id={id} />)
    }

    const handleOpenDeleteConfirmationDialog = () => {
        dialog.open(
            <Confirmation
                title="Удаление рецензии"
                message="Вы уверены, что хотите удалить эту рецензию? Это действие необратимо."
                intent="danger"
                onConfirm={handleDeleteReview}
            />,
        )
    }

    return (
        <div className="flex items-center justify-start gap-x-4">
            <button
                type="button"
                aria-label="Изменить рецензию"
                className="touch-area relative cursor-pointer text-xs text-gray-300 hover:text-gray-950"
                onClick={handleOpenReviewUpdateDialog}
            >
                <SquarePenIcon />
            </button>
            <button
                type="button"
                aria-label="Удалить рецензию"
                className="touch-area relative cursor-pointer text-xs text-gray-300 hover:text-gray-950"
                onClick={handleOpenDeleteConfirmationDialog}
            >
                <TrashIcon />
            </button>
        </div>
    )
}
