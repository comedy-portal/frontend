import { SignUp } from '@/components/features/auth/sign-up'
import { ReviewCreate } from '@/components/features/dialogs/reviews-form/review-create'
import { ReviewUpdate } from '@/components/features/dialogs/reviews-form/review-update'
import { useDialog } from '@/components/providers/dialog-provider'
import { OwnReview } from '@/utils/types/common'

// A guest gets the sign up first; a user edits the own review, or writes a new one
export const useOpenReviewDialog = (contentId: number, review: OwnReview | undefined, isAuth: boolean) => {
    const dialog = useDialog()

    return () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        dialog.open(review ? <ReviewUpdate id={review.id} /> : <ReviewCreate contentId={contentId} />)
    }
}
