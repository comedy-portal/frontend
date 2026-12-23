import { SquarePenIcon, TrashIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { Dropdown } from '@/components/ui/dropdown'
import { messages } from '@/messages'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

type ReviewOwnMenuProps = {
    id: number
    contentId: number
}

export const ReviewOwnMenu = ({ id, contentId }: ReviewOwnMenuProps) => {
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
        <Dropdown
            label="Действия с рецензией"
            items={[
                { label: 'Редактировать', IconComponent: SquarePenIcon, onClick: handleOpenReviewUpdateDialog },
                { label: 'Удалить', IconComponent: TrashIcon, onClick: handleOpenDeleteConfirmationDialog },
            ]}
            variant="icon"
        />
    )
}
