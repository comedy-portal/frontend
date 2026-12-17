import classNames from 'classnames'

type ContentBlockSkeletonProps = {
    className?: string
}

export const ContentBlockSkeleton = ({ className }: ContentBlockSkeletonProps) => {
    return <div className={classNames(className, 'rounded-lg bg-gray-300')} />
}
