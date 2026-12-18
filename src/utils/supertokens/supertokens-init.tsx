import { useSettings } from '@/components/providers/settings-provider'
import { initSuperTokens } from '@/utils/supertokens/config'

type SuperTokensInitProps = {
    children: React.ReactNode
}

// Initializes SuperTokens in the browser during the first render, before any child effect calls it
export const SuperTokensInit = ({ children }: SuperTokensInitProps) => {
    const settings = useSettings()

    if (typeof window !== 'undefined') {
        initSuperTokens(settings.name)
    }

    return children
}
