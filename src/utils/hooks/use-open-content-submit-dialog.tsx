import { SignUp } from '@/components/features/auth/sign-up'
import { ContentSubmit } from '@/components/features/dialogs/content-submit/content-submit'
import { useDialog } from '@/components/providers/dialog-provider'

// Only users can submit content, so a guest is asked to sign up first
export const useOpenContentSubmitDialog = () => {
    const dialog = useDialog()

    return (isAuth: boolean) => {
        dialog.open(isAuth ? <ContentSubmit /> : <SignUp />)
    }
}
