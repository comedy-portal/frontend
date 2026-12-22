'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'
import ScrollContainer from 'react-indiana-drag-scroll'

import classNames from 'classnames'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

const ARROW_CLASS_NAME =
    'absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-gray-950 shadow-md ring-1 ring-gray-200 transition-opacity hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 pointer-fine:flex'

type HorizontalScrollerProps = {
    children: ReactNode
    className?: string
}

// A row that scrolls by dragging, swiping, the wheel or the arrows; the arrows move it by one item and show only
// with a mouse, at the sides where there is something to scroll to. Below `sm` they reach out only as far as the page
// padding, otherwise they widen the page
export const HorizontalScroller = ({ children, className }: HorizontalScrollerProps) => {
    const scrollRef = useRef<HTMLElement>(null)

    const [canScrollBack, setCanScrollBack] = useState(false)
    const [canScrollForward, setCanScrollForward] = useState(false)

    const handleTrackScrollPosition = () => {
        const element = scrollRef.current

        if (!element) {
            return
        }

        setCanScrollBack(element.scrollLeft > 1)
        setCanScrollForward(element.scrollLeft + element.clientWidth < element.scrollWidth - 1)
    }

    const handleScrollBack = () => {
        scrollByItem(scrollRef.current, -1)
    }

    const handleScrollForward = () => {
        scrollByItem(scrollRef.current, 1)
    }

    // The observer reports the size once it starts, so the arrows appear without a scroll. Scrolling is tracked
    // natively: the package's onScroll skips the first event of every scroll, so a single wheel step was missed
    useEffect(() => {
        const element = scrollRef.current

        if (!element) {
            return
        }

        const observer = new ResizeObserver(handleTrackScrollPosition)
        observer.observe(element)
        element.addEventListener('scroll', handleTrackScrollPosition, { passive: true })

        return () => {
            observer.disconnect()
            element.removeEventListener('scroll', handleTrackScrollPosition)
        }
    }, [])

    return (
        <div className="relative">
            {/* The package scrolls both axes by default, so a row a pixel taller than its items moved and bounced
                up and down while dragged. Its own styles are not in a layer, so the override is important */}
            <ScrollContainer
                innerRef={scrollRef}
                vertical={false}
                hideScrollbars={false}
                className={classNames('scrollbar-hidden overflow-y-hidden!', className)}
            >
                {children}
            </ScrollContainer>

            <button
                type="button"
                aria-label="Прокрутить назад"
                tabIndex={canScrollBack ? 0 : -1}
                className={classNames(
                    ARROW_CLASS_NAME,
                    'left-0 -translate-x-4 sm:-translate-x-1/2',
                    canScrollBack ? null : 'pointer-events-none opacity-0',
                )}
                onClick={handleScrollBack}
            >
                <ChevronLeftIcon size={20} />
            </button>

            <button
                type="button"
                aria-label="Прокрутить вперёд"
                tabIndex={canScrollForward ? 0 : -1}
                className={classNames(
                    ARROW_CLASS_NAME,
                    'right-0 translate-x-4 sm:translate-x-1/2',
                    canScrollForward ? null : 'pointer-events-none opacity-0',
                )}
                onClick={handleScrollForward}
            >
                <ChevronRightIcon size={20} />
            </button>
        </div>
    )
}

// Scrolls to the next item boundary, so the row always stops at the start of an item
const scrollByItem = (element: HTMLElement | null, direction: 1 | -1) => {
    const item = element?.firstElementChild

    if (!element || !(item instanceof HTMLElement)) {
        return
    }

    const gap = parseFloat(getComputedStyle(element).columnGap) || 0
    const step = item.offsetWidth + gap
    const index = Math.round(element.scrollLeft / step) + direction
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    element.scrollTo({ left: index * step, behavior: isReducedMotion ? 'auto' : 'smooth' })
}
