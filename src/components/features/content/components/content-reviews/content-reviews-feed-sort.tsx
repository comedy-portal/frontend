'use client'

import { SortDropdown } from '@/components/features/common/sort-dropdown'
import { ReviewsUrlSortBy } from '@/utils/filters/reviews-filters'

const SORT_OPTIONS = [
    { label: 'Сначала новые', value: ReviewsUrlSortBy.DATE_DESC },
    { label: 'Сначала старые', value: ReviewsUrlSortBy.DATE_ASC },
    { label: 'По убыванию оценки', value: ReviewsUrlSortBy.MARK_DESC },
    { label: 'По возрастанию оценки', value: ReviewsUrlSortBy.MARK_ASC },
]

type ContentReviewsFeedSortProps = {
    sort: ReviewsUrlSortBy
    onSortChange: (sort: ReviewsUrlSortBy) => void
}

export const ContentReviewsFeedSort = ({ sort, onSortChange }: ContentReviewsFeedSortProps) => {
    return (
        <div className="absolute top-1.75 right-0">
            <SortDropdown options={SORT_OPTIONS} value={sort} onChange={onSortChange} />
        </div>
    )
}
