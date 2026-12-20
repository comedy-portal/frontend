import { useEffect } from 'react'

const KEEP_IN_VIEW_MS = 3000
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const

// The browser scrolls to the anchor once, while images and client data above it still load and push it down,
// mostly on phones. Until they settle, or until the user scrolls, the anchor is brought back to the top.
export const useKeepHashTargetInView = (id: string) => {
    useEffect(() => {
        const element = document.getElementById(id)

        if (window.location.hash !== `#${id}` || !element) {
            return
        }

        let isStopped = false

        const handleScrollToTarget = () => {
            if (!isStopped) {
                element.scrollIntoView({ block: 'start' })
            }
        }

        const handleStopKeepingInView = () => {
            isStopped = true
        }

        const observer = new ResizeObserver(handleScrollToTarget)
        const timeoutId = window.setTimeout(handleStopKeepingInView, KEEP_IN_VIEW_MS)

        observer.observe(document.body)
        USER_SCROLL_EVENTS.forEach(event => {
            window.addEventListener(event, handleStopKeepingInView, { passive: true })
        })

        return () => {
            observer.disconnect()
            window.clearTimeout(timeoutId)
            USER_SCROLL_EVENTS.forEach(event => {
                window.removeEventListener(event, handleStopKeepingInView)
            })
        }
    }, [id])
}
