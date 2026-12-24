import { apiFetch } from '@/services/api-fetch'
import { GetReviewsResponse } from '@/utils/redux/services/reviews/reviews.types'

const REVIEWS_COUNT_REVALIDATE_SECONDS = 300

// The count is only for the structured data, so its failure does not break the page
export const getContentReviewsCount = async (contentId: number): Promise<number> => {
    try {
        const { total } = await apiFetch<GetReviewsResponse>(`/reviews?content_id=${contentId}&with_text=true&take=1`, {
            revalidate: REVIEWS_COUNT_REVALIDATE_SECONDS,
        })

        return total
    } catch (error) {
        console.error('Failed to get the reviews count', error)

        return 0
    }
}
