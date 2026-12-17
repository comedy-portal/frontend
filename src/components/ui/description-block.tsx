'use client'

import { useState } from 'react'

type DescriptionBlockProps = {
    text: string
    limit: number
}

export const DescriptionBlock = ({ text, limit }: DescriptionBlockProps) => {
    const [isExpanded, setIsExpanded] = useState(false)

    const isTruncated = text.length > limit
    const displayedText = isExpanded || !isTruncated ? text : `${text.slice(0, limit)}...`

    const handleToggleExpanded = () => {
        setIsExpanded(!isExpanded)
    }

    return (
        <div className="whitespace-pre-line">
            {displayedText}{' '}
            {isTruncated ? (
                <button
                    type="button"
                    aria-expanded={isExpanded}
                    className="cursor-pointer text-gray-500 hover:text-gray-950"
                    onClick={handleToggleExpanded}
                >
                    {isExpanded ? 'Скрыть' : 'Показать всё'}
                </button>
            ) : null}
        </div>
    )
}
