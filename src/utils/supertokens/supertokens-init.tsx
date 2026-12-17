'use client'

import SuperTokensAuth from 'supertokens-web-js'

import { config } from '@/utils/supertokens/config'

if (typeof window !== 'undefined') {
    SuperTokensAuth.init(config())
}

type SuperTokensInitProps = {
    children: React.ReactNode
}

export const SuperTokensInit = ({ children }: SuperTokensInitProps) => {
    return children
}
