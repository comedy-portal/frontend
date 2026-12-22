'use client'

import { PlusCircleIcon } from 'lucide-react'

import { useOpenContentSubmitDialog } from '@/utils/hooks/use-open-content-submit-dialog'

type FooterSubmitContentProps = {
    isAuth: boolean
}

export const FooterSubmitContent = ({ isAuth }: FooterSubmitContentProps) => {
    const openContentSubmitDialog = useOpenContentSubmitDialog()

    return (
        <section className="bg-gray-800 py-10">
            <div className="wrapper flex flex-col text-center">
                <h2 className="m-auto mb-3 max-w-2xl text-xl leading-7 font-semibold tracking-[-0.4px] text-white sm:text-2xl">
                    Знаете выступление, которого здесь&nbsp;нет?
                </h2>

                <p className="m-auto mb-5 max-w-2xl text-sm leading-5 text-gray-200 sm:text-base sm:leading-6">
                    Предложите его, и&nbsp;после проверки мы&nbsp;добавим его в&nbsp;каталог, чтобы другие зрители тоже
                    могли его оценить.
                </p>

                <div>
                    <button
                        type="button"
                        className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-x-2 rounded-lg border border-gray-100 bg-white px-6 text-sm font-semibold text-nowrap text-gray-950 hover:border-white hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                        onClick={() => openContentSubmitDialog(isAuth)}
                    >
                        <PlusCircleIcon size={18} strokeWidth={2} aria-hidden />
                        Предложить контент
                    </button>
                </div>
            </div>
        </section>
    )
}
