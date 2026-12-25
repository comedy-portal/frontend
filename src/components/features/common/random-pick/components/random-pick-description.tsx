import { useEffect, useRef } from 'react'

import classNames from 'classnames'

type RandomPickDescriptionProps = {
    description?: string | null
    className?: string
}

// Takes the free height of the card and cuts the text at the last whole line that fits.
// The text is out of the flow, so its length never changes the height of the card and the buttons stay in place.
export const RandomPickDescription = ({ description, className }: RandomPickDescriptionProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLParagraphElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const text = textRef.current

        if (!container || !text) {
            return
        }

        // Set on the element, not in the state: the observer runs before the paint, so the text does not jump
        const handleFitLines = () => {
            const lineHeight = parseFloat(getComputedStyle(text).lineHeight)
            const linesQty = Math.floor(container.clientHeight / lineHeight)

            text.style.webkitLineClamp = String(Math.max(linesQty, 1))
        }

        const observer = new ResizeObserver(handleFitLines)
        observer.observe(container)

        return () => {
            observer.disconnect()
        }
    }, [])

    return (
        <div ref={containerRef} className={classNames('relative min-h-20 grow text-sm', className)}>
            <p ref={textRef} className="absolute inset-x-0 top-0 line-clamp-4">
                {description}
            </p>
        </div>
    )
}
