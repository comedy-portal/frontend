import { StarIcon } from 'lucide-react'

import { Button } from '@/components/ui/forms/button'
import { OwnReview } from '@/utils/types/common'

import { useOpenReviewDialog } from '../hooks/use-open-review-dialog'

type ContentReviewButtonProps = {
    contentId: number
    review?: OwnReview
    isAuth: boolean
}

export const ContentReviewButton = ({ contentId, review, isAuth }: ContentReviewButtonProps) => {
    const handleOpenReviewDialog = useOpenReviewDialog(contentId, review, isAuth)

    return (
        <Button size="lg" className="flex items-center justify-center gap-x-2" onClick={handleOpenReviewDialog}>
            <StarIcon size={24} /> {review?.text ? 'Изменить рецензию' : 'Оставить рецензию'}
        </Button>
    )
}
