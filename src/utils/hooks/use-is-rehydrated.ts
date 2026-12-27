import { useAppSelector } from '@/redux/hooks'
import { useIsClient } from '@/utils/hooks/use-is-client'

export const useIsRehydrated = (): boolean => {
    const isClient = useIsClient()
    const isRehydrated = useAppSelector(state => state._persist.rehydrated)

    return isClient && isRehydrated
}
