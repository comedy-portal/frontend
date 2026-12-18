import { useIsClient } from '@/utils/hooks/use-is-client'
import { useAppSelector } from '@/utils/redux/hooks'

export const useIsRehydrated = (): boolean => {
    const isClient = useIsClient()
    const isRehydrated = useAppSelector(state => state._persist.rehydrated)

    return isClient && isRehydrated
}
