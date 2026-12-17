'use client'

import { PlusCircleIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

type HeaderSubmitContentProps = {
    isAuth: boolean
    onNavigate?: () => void
}

export const HeaderSubmitContent = ({ isAuth, onNavigate }: HeaderSubmitContentProps) => {
    const dialog = useDialog()
    const router = useRouter()

    const handleOpenContentSubmit = () => {
        onNavigate?.()

        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        router.push('/content/submit')
    }

    return (
        <button
            type="button"
            aria-label="Предложить контент"
            className="cursor-pointer px-2 text-left font-bold text-gray-300 hover:text-white lg:flex-none lg:px-0"
            onClick={handleOpenContentSubmit}
        >
            <span className="flex items-center justify-between lg:hidden">
                Предложить контент
                <span className="text-gray-700">
                    <PlusCircleIcon size={20} />
                </span>
            </span>

            <span className="hidden lg:block">
                <PlusCircleIcon />
            </span>
        </button>
    )
}
