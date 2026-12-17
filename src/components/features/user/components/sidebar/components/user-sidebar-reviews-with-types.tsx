'use client'

import { useMemo, useState } from 'react'

import classNames from 'classnames'
import { ChevronDownIcon } from 'lucide-react'

import { contentTypesDict } from '@/utils/dict/content-types'
import { ContentType } from '@/utils/enums/common'

import { UserSidebarStatRow } from './user-sidebar-stat-row'

type UserSidebarReviewsWithTypesProps = {
    total: number
    reviewsByType?: Partial<Record<ContentType, number>>
}

export const UserSidebarReviewsWithTypes = ({ total, reviewsByType }: UserSidebarReviewsWithTypesProps) => {
    const [isOpen, setIsOpen] = useState(false)

    // In the order of the content types navigation
    const reviewsByTypeRows = useMemo(() => {
        const counts = new Map(Object.entries(reviewsByType ?? {}).map(([type, count]) => [type.toLowerCase(), count]))

        return contentTypesDict
            .filter(contentType => counts.has(contentType.slug))
            .map(contentType => ({ ...contentType, count: counts.get(contentType.slug) ?? 0 }))
    }, [reviewsByType])

    const hasReviews = reviewsByTypeRows.length > 0

    const handleToggleTypes = () => {
        setIsOpen(!isOpen)
    }

    return (
        <li className="flex flex-col gap-y-2">
            <div className="flex items-center justify-between gap-x-1 text-left">
                {hasReviews ? (
                    <button
                        type="button"
                        aria-expanded={isOpen}
                        className="flex cursor-pointer items-center gap-2 whitespace-nowrap"
                        onClick={handleToggleTypes}
                    >
                        Оценено выступлений
                        <ChevronDownIcon
                            size={16}
                            className={classNames('transition-transform', isOpen ? 'rotate-180' : null)}
                        />
                    </button>
                ) : (
                    <div className="whitespace-nowrap">Оценено выступлений</div>
                )}

                <div className="mt-1 h-1.25 grow border-b-2 border-dotted border-black/40" />

                <div className="text-xl font-bold">{total}</div>
            </div>

            {hasReviews && isOpen ? (
                <ul className="ml-4 flex flex-col gap-y-1">
                    {reviewsByTypeRows.map(row => (
                        <UserSidebarStatRow
                            key={`user-sidebar-reviews-type-${row.slug}`}
                            label={row.label}
                            value={row.count}
                            variant="sub"
                        />
                    ))}
                </ul>
            ) : null}
        </li>
    )
}
