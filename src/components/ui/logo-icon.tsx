type LogoIconProps = {
    size: number
    className?: string
}

export const LogoIcon = ({ size, className }: LogoIconProps) => {
    return (
        <svg aria-hidden viewBox="0 0 32 32" width={size} height={size} fill="none" className={className}>
            <rect x="10.5" y="1.5" width="11" height="19.5" rx="5.5" fill="currentColor" />
            <path
                d="M2.75 15.5C4 23.5 9.3 28.25 16 28.25S28 23.5 29.25 15.5"
                strokeWidth="4"
                strokeLinecap="round"
                className="stroke-top"
            />
        </svg>
    )
}
