import { SignUp } from '@/components/features/auth/sign-up'
import { ReviewCreate } from '@/components/features/dialogs/reviews-form/review-create'
import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { RatingBar } from '@/components/ui/rating-bar/rating-bar'
import { OwnReview } from '@/utils/types/common'

type ContentMyRatingProps = {
    contentId: number
    review?: Pick<OwnReview, 'id' | 'mark'>
    isAuth: boolean
}

export const ContentMyRating = ({ contentId, review, isAuth }: ContentMyRatingProps) => {
    const dialog = useDialog()

    const handleOpenReviewCreateDialog = (mark: number) => {
        dialog.open(isAuth ? <ReviewCreate contentId={contentId} initialMark={mark} /> : <SignUp />)
    }

    const handleOpenReviewUpdateDialog = (reviewId: number) => {
        dialog.open(isAuth ? <ReviewUpdate id={reviewId} /> : <SignUp />)
    }

    if (!review) {
        return (
            <RatingBar
                value={0}
                caption="Моя оценка"
                isEditable
                onChange={handleOpenReviewCreateDialog}
                onClick={() => handleOpenReviewCreateDialog(0)}
            />
        )
    }

    return (
        <RatingBar
            value={review.mark}
            caption="Моя оценка"
            isHighlight
            onClick={() => handleOpenReviewUpdateDialog(review.id)}
        />
    )
}
