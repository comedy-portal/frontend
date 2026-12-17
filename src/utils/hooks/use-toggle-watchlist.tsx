import { useState } from 'react'

import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { watchlistsAPI } from '@/utils/redux/services/watchlists/watchlists.api'

type UseToggleWatchlistOptions = {
    contentId: number
    isAuth: boolean
    isInWatchlist: boolean
    onSuccess?: (isInWatchlist: boolean) => void
}

export const useToggleWatchlist = ({ contentId, isAuth, isInWatchlist, onSuccess }: UseToggleWatchlistOptions) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [isToggling, setIsToggling] = useState(false)

    const [addToWatchlist] = watchlistsAPI.useAddToWatchlistMutation()
    const [deleteFromWatchlist] = watchlistsAPI.useDeleteFromWatchlistMutation()

    const toggleWatchlist = async () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        // A double click must not add and remove the content right away
        if (isToggling) {
            return
        }

        setIsToggling(true)

        try {
            if (isInWatchlist) {
                await deleteFromWatchlist(contentId).unwrap()
            } else {
                await addToWatchlist(contentId).unwrap()
            }

            router.refresh()
            onSuccess?.(!isInWatchlist)
        } catch (error) {
            console.error('Failed to toggle the watchlist', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            setIsToggling(false)
        }
    }

    return { toggleWatchlist, isToggling }
}
