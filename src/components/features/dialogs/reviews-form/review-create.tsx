'use client'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

import { ReviewForm, ReviewFormValues } from './review-form'

type ReviewCreateProps = {
    contentId: number
    initialMark?: number
}

export const ReviewCreate = ({ contentId, initialMark = 0 }: ReviewCreateProps) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [createReview, { isLoading }] = reviewsAPI.useCreateReviewMutation()

    const handleSaveReview = async (values: ReviewFormValues) => {
        try {
            await createReview({ contentId, mark: values.mark, text: values.text.trim() || null }).unwrap()
            router.refresh()
            dialog.close()
        } catch (error) {
            console.error('Failed to create the review', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-bold">Моя рецензия</h1>
            <hr className="border-gray-950" />
            <ReviewForm
                initialValues={{ mark: initialMark, text: '' }}
                isLoading={isLoading}
                onSubmit={handleSaveReview}
            />
        </div>
    )
}
