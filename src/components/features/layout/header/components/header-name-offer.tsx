'use client'

import { useEffect, useEffectEvent } from 'react'

import { UserNameForm } from '@/components/features/common/user-name-form'
import { useDialog } from '@/components/providers/dialog-provider'
import { userAPI } from '@/redux/services/user/user.api'

type HeaderNameOfferProps = {
    username: string
}

// Opens the dialog with the name once: after the registration, and for users who still have a generated username
export const HeaderNameOffer = ({ username }: HeaderNameOfferProps) => {
    const dialog = useDialog()

    const [markNameOffered] = userAPI.useMarkNameOfferedMutation()

    const offerName = useEffectEvent(() => {
        dialog.open(<UserNameForm username={username} isOffer />)

        void markNameOffered()
            .unwrap()
            .catch(error => {
                console.error('Failed to save that the name was offered', error)
            })
    })

    useEffect(() => {
        offerName()
    }, [])

    return null
}
