import classNames from 'classnames'
import { SquarePenIcon, TrashIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { messages } from '@/messages'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

const BUTTON_CLASSES = 'touch-area relative inline-flex cursor-pointer items-center gap-x-1 text-xs text-gray-500'

type ReviewOwnControlsProps = {
    id: number
    contentId: number
}

// The viewer's own review: phones show only the icons
export const ReviewOwnControls = ({ id, contentId }: ReviewOwnControlsProps) => {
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
        <div className="flex items-center gap-x-4">
            <button
                type="button"
                aria-label="Редактировать рецензию"
                className={classNames(BUTTON_CLASSES, 'hover:text-gray-950')}
                onClick={handleOpenReviewUpdateDialog}
            >
                <SquarePenIcon className="size-5 sm:size-4" aria-hidden />
                <span className="hidden sm:inline">Редактировать</span>
            </button>
            <button
                type="button"
                aria-label="Удалить рецензию"
                className={classNames(BUTTON_CLASSES, 'hover:text-red-500')}
                onClick={handleOpenDeleteConfirmationDialog}
            >
                <TrashIcon className="size-5 sm:size-4" aria-hidden />
                <span className="hidden sm:inline">Удалить</span>
            </button>
        </div>
    )
}
