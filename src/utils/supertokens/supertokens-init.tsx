'use client'

import SuperTokensAuth from 'supertokens-web-js'

import { config } from '@/utils/supertokens/config'

if (typeof window !== 'undefined') {
    // SuperTokens web SDK runs in the browser only
    SuperTokensAuth.init(config())
}

type SuperTokensInitProps = {
    children: React.ReactNode
}

export const SuperTokensInit = ({ children }: SuperTokensInitProps) => {
    return children
}
