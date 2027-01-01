import { WEBSITE_DOMAIN } from '@/utils/constants'
import { buildUserUrl } from '@/utils/helpers/urls'

type UsernameHintProps = {
    username: string
}

// Under the username field: shows what the username is for
export const UsernameHint = ({ username }: UsernameHintProps) => {
    return (
        <p className="text-xs text-gray-500">
            Адрес профиля{' '}
            <span className="break-all">
                {new URL(WEBSITE_DOMAIN).host}
                {buildUserUrl(username.trim().toLowerCase())}
            </span>
        </p>
    )
}
