import classNames from 'classnames'

const SIZE_CLASSES = {
    xs: 'h-4 py-0.5',
    sm: 'h-5 py-1',
    base: 'h-6 py-1',
    lg: 'h-7 py-1',
    xl: 'h-7 py-1',
    '2xl': 'h-8 py-1',
    '4xl': 'h-10 py-1',
}

const VARIANT_CLASSES = {
    card: 'bg-gray-100',
    page: 'bg-gray-200',
}

type TextSkeletonProps = {
    // The line height of the text it stands for: the bar is the glyph height, padding makes up the rest
    size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '4xl'
    // `card` sits on a white card or dialog, `page` on the gray page background
    variant?: 'card' | 'page'
    className?: string
}

export const TextSkeleton = ({ size = 'base', variant = 'page', className }: TextSkeletonProps) => {
    return (
        <div className={classNames(SIZE_CLASSES[size], className)}>
            <div className={classNames('h-full rounded-lg', VARIANT_CLASSES[variant])} />
        </div>
    )
}
