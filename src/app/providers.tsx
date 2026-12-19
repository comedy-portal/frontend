'use client'

import { DialogProvider } from '@/components/providers/dialog-provider'
import { ReduxProvider } from '@/components/providers/redux-provider'
import { SettingsProvider } from '@/components/providers/settings-provider'
import { ToastProvider } from '@/components/providers/toast-provider'
import { SuperTokensInit } from '@/utils/supertokens/supertokens-init'
import { SettingsEntity } from '@/utils/types/settings'

type ProvidersProps = {
    settings: SettingsEntity
    children: React.ReactNode
}

export function Providers({ settings, children }: ProvidersProps) {
    return (
        <SettingsProvider settings={settings}>
            <ReduxProvider>
                <SuperTokensInit>
                    <ToastProvider>
                        <DialogProvider>{children}</DialogProvider>
                    </ToastProvider>
                </SuperTokensInit>
            </ReduxProvider>
        </SettingsProvider>
    )
}
