import { ReactNode } from 'react'

import { ChevronRightIcon } from 'lucide-react'

type FaqExpanderProps = {
    title: string
    children: ReactNode
}

// A native <details>: the answer stays in the HTML for search engines and works without JavaScript
export const FaqExpander = ({ title, children }: FaqExpanderProps) => {
    return (
        <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg bg-gray-200 p-4 transition-colors group-open:bg-gray-300 hover:bg-gray-300 [&::-webkit-details-marker]:hidden">
                <h2>{title}</h2>
                <ChevronRightIcon className="text-gray-500 transition-transform group-open:rotate-90" />
            </summary>
            <div className="p-4">{children}</div>
        </details>
    )
}
