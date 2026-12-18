'use client'

import { useEffect, useRef, useState } from 'react'

import classNames from 'classnames'
import { ChevronsUpIcon } from 'lucide-react'

const VISIBLE_AFTER_SCROLL_Y = 300

export const ScrollToTopButton = () => {
    const lastScrollYRef = useRef(0)

    const [isVisible, setIsVisible] = useState(false)
    const [isScrollingUp, setIsScrollingUp] = useState(false)

    useEffect(() => {
        const handleTrackScroll = () => {
            const currentScrollY = window.scrollY

            setIsVisible(currentScrollY > VISIBLE_AFTER_SCROLL_Y)
            setIsScrollingUp(currentScrollY < lastScrollYRef.current)
            lastScrollYRef.current = currentScrollY
        }

        window.addEventListener('scroll', handleTrackScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleTrackScroll)
    }, [])

    const handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    if (!isVisible) {
        return null
    }

    return (
        <button
            type="button"
            aria-label="Вернуться наверх"
            className="fixed right-6 bottom-6 z-40 flex items-center gap-x-1 rounded-full bg-gray-600 p-3 text-white hover:bg-gray-950"
            onClick={handleScrollToTop}
        >
            <ChevronsUpIcon />
            <span className={classNames('sm:hidden!', isScrollingUp ? 'block' : 'hidden')}>Вверх</span>
        </button>
    )
}
