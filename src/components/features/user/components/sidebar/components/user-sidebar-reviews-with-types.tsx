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

    const reviewsByTypeRows = useMemo(() => {
        return contentTypesDict
            .filter(contentType => reviewsByType?.[contentType.type] !== undefined)
            .map(contentType => ({ ...contentType, count: reviewsByType?.[contentType.type] ?? 0 }))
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

                <div className="mt-1 h-1.25 min-w-2 grow border-b-2 border-dotted border-black/40" />

                <div className="shrink-0 text-xl font-semibold">{total}</div>
            </div>

            {hasReviews && isOpen ? (
                <ul className="ml-4 flex flex-col gap-y-1">
                    {reviewsByTypeRows.map(row => (
                        <UserSidebarStatRow
                            key={`user-sidebar-reviews-type-${row.type}`}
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
