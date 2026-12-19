import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { ComplaintReasons } from '@/utils/enums/common'
import { reviewsAPI } from '@/utils/redux/services/reviews/reviews.api'
import { ReviewComplaintInputs } from '@/utils/redux/services/reviews/reviews.types'

import { ComplaintForm } from './complaint-form'

type ComplaintFormReviewProps = {
    reviewId: number
}

export const ComplaintFormReview = ({ reviewId }: ComplaintFormReviewProps) => {
    const dialog = useDialog()
    const toast = useToast()

    const [createReviewComplaint, { isLoading }] = reviewsAPI.useCreateReviewComplaintMutation()

    const initialValues: ReviewComplaintInputs = {
        reviewId,
        reason: ComplaintReasons.ABUSE,
        text: '',
    }

    const handleSendComplaint = async (inputs: ReviewComplaintInputs) => {
        try {
            await createReviewComplaint({ ...inputs, text: inputs.text.trim() }).unwrap()
            toast.success('Жалоба отправлена', 'Мы проверим рецензию и примем меры, если она нарушает правила.')
            dialog.close()
        } catch (error) {
            console.error('Failed to send the complaint', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        }
    }

    return (
        <div className="w-full space-y-4 sm:w-104">
            <h1 className="text-lg font-semibold">Пожаловаться на рецензию</h1>
            <hr className="border-gray-950" />
            <ComplaintForm initialValues={initialValues} isLoading={isLoading} onSubmit={handleSendComplaint} />
        </div>
    )
}
