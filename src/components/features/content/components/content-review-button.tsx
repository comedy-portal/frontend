'use client'

import { StarIcon } from 'lucide-react'

import { SignUp } from '@/components/features/auth/sign-up'
import { ReviewCreate } from '@/components/features/dialogs/reviews-form/review-create'
import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { Button } from '@/components/ui/forms/button'

type ContentReviewButtonProps = {
    contentId: number
    review?: {
        id: number
        text?: string
    }
    isAuth: boolean
}

export const ContentReviewButton = ({ contentId, review, isAuth }: ContentReviewButtonProps) => {
    const dialog = useDialog()

    const handleOpenReviewDialog = () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        dialog.open(review ? <ReviewUpdate id={review.id} /> : <ReviewCreate contentId={contentId} />)
    }

    return (
        <Button size="lg" className="flex items-center justify-center gap-x-2" onClick={handleOpenReviewDialog}>
            <StarIcon size={24} /> {review?.text ? 'Изменить рецензию' : 'Оставить рецензию'}
        </Button>
    )
}
