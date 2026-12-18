import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

// Only users can submit content, so a guest is asked to sign up first
export const useOpenContentSubmit = (isAuth: boolean) => {
    const dialog = useDialog()
    const router = useRouter()

    return () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        router.push('/content/submit')
    }
}
