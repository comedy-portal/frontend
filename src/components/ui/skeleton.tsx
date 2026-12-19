import { ReactNode } from 'react'

import classNames from 'classnames'

type SkeletonProps = {
    children?: ReactNode
    className?: string
}

// The root of every skeleton: it tells screen readers that the block is loading and pulses.
// A skeleton nested in another one stops its own pulse, so the opacity does not multiply.
export const Skeleton = ({ children, className }: SkeletonProps) => {
    return (
        <div
            role="status"
            aria-label="Загрузка"
            className={classNames('animate-pulse [&_[role=status]]:animate-none', className)}
        >
            {children}
        </div>
    )
}
