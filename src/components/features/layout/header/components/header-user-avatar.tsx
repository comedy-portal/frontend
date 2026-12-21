type HeaderUserAvatarProps = {
    username: string
}

export const HeaderUserAvatar = ({ username }: HeaderUserAvatarProps) => {
    return (
        <span
            aria-hidden
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-700 text-sm font-semibold text-white uppercase"
        >
            {username.charAt(0)}
        </span>
    )
}
