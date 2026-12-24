import { useState } from 'react'

type DescriptionBlockProps = {
    text: string
    limit: number
}

export const DescriptionBlock = ({ text, limit }: DescriptionBlockProps) => {
    const [isExpanded, setIsExpanded] = useState(false)

    const isTruncated = text.length > limit

    const handleToggleExpanded = () => {
        setIsExpanded(!isExpanded)
    }

    return (
        <div className="whitespace-pre-line">
            {text.slice(0, limit)}
            {isTruncated ? (
                <>
                    {/* The rest is hidden and not removed: search engines do not click and index only what is in the HTML */}
                    <span hidden={!isExpanded}>{text.slice(limit)}</span>
                    {isExpanded ? ' ' : '... '}
                    <button
                        type="button"
                        aria-expanded={isExpanded}
                        className="cursor-pointer text-gray-500 hover:text-gray-950"
                        onClick={handleToggleExpanded}
                    >
                        {isExpanded ? 'Скрыть' : 'Показать всё'}
                    </button>
                </>
            ) : null}
        </div>
    )
}
