'use client'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { CommonError } from '@/components/ui/common-error'
import { messages } from '@/messages'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'

import { ReviewForm, ReviewFormValues } from './review-form'
import { ReviewUpdateSkeleton } from './review-update-skeleton'

type ReviewUpdateProps = {
    id: number
}

export const ReviewUpdate = ({ id }: ReviewUpdateProps) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const { data, isSuccess, isError } = reviewsAPI.useGetReviewByIdQuery({ id })
    const [updateReview, { isLoading }] = reviewsAPI.useUpdateReviewMutation()

    const handleSaveReview = async (values: ReviewFormValues) => {
        if (!data) {
            return
        }

        try {
            await updateReview({
                id,
                contentId: data.content.id,
                mark: values.mark,
                text: values.text.trim() || null,
            }).unwrap()
            router.refresh()
            dialog.close()
        } catch (error) {
            console.error('Failed to update the review', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <ReviewUpdateSkeleton />
    }

    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-bold">Моя рецензия</h1>
            <hr className="border-gray-950" />
            <ReviewForm
                initialValues={{ mark: data.mark, text: data.text ?? '' }}
                isLoading={isLoading}
                onSubmit={handleSaveReview}
            />
        </div>
    )
}
