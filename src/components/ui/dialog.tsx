import { MouseEvent, ReactNode } from 'react'

import { XIcon } from 'lucide-react'
import { useScrollLock } from 'usehooks-ts'

type DialogProps = {
    content: ReactNode
    onClose: () => void
}

export const Dialog = ({ content, onClose }: DialogProps) => {
    useScrollLock()

    // Next.js prevents the default action only of a link it opens in the same tab. The page changes under the dialog
    // then, or stays the same when the link leads to it, so the dialog has to close by itself
    const handleCloseOnNavigation = (event: MouseEvent<HTMLDivElement>) => {
        if (event.defaultPrevented && event.target instanceof Element && event.target.closest('a')) {
            onClose()
        }
    }

    return (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-16">
            <div className="fixed inset-0 z-40 bg-gray-950 opacity-50" />
            <div className="flex min-h-full items-center justify-center">
                <div
                    className="relative z-50 w-full rounded-2xl bg-white p-8 shadow-lg sm:w-auto sm:p-12"
                    onClick={handleCloseOnNavigation}
                >
                    <button
                        type="button"
                        aria-label="Закрыть"
                        className="absolute top-4 right-3 z-50 cursor-pointer text-gray-300 hover:text-gray-950 sm:right-4"
                        onClick={onClose}
                    >
                        <XIcon />
                    </button>
                    {content}
                </div>
            </div>
        </div>
    )
}
