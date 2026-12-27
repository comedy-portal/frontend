import SuperTokensAuth from 'supertokens-web-js'
import EmailVerificationWebJs from 'supertokens-web-js/recipe/emailverification'
import PasswordlessWebJs from 'supertokens-web-js/recipe/passwordless'
import SessionWebJs from 'supertokens-web-js/recipe/session'
import { SuperTokensConfig } from 'supertokens-web-js/types'

import { resetSessionState } from '@/redux/features/session-actions'
import { api } from '@/redux/services/api'
import { store } from '@/redux/store'
import { API_BASE_PATH, API_DOMAIN } from '@/utils/constants'

let isInitialized = false

// Runs once; the app name is the backend's, from its settings
export const initSuperTokens = (appName: string) => {
    if (isInitialized) {
        return
    }

    SuperTokensAuth.init(buildConfig(appName))
    isInitialized = true
}

const buildConfig = (appName: string): SuperTokensConfig => {
    return {
        appInfo: {
            appName,
            apiDomain: API_DOMAIN,
            apiBasePath: `${API_BASE_PATH}/auth`,
        },
        recipeList: [
            PasswordlessWebJs.init(),
            EmailVerificationWebJs.init(),
            SessionWebJs.init({
                override: {
                    functions: originalImplementation => {
                        return {
                            ...originalImplementation,
                            signOut: async input => {
                                await originalImplementation.signOut(input)
                                store.dispatch(resetSessionState())
                                store.dispatch(api.util.resetApiState())
                            },
                        }
                    },
                },
            }),
        ],
    }
}
