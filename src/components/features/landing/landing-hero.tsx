'use client'

import Link from 'next/link'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'

// Hidden from the landing for now and kept on purpose to bring it back later: cleanups must not delete it
// or its image (`public/images/promo/comedy-portal.jpg`)
type LandingHeroProps = {
    isAuth: boolean
}

export const LandingHero = ({ isAuth }: LandingHeroProps) => {
    const dialog = useDialog()

    const handleOpenSignUpDialog = () => {
        dialog.open(<SignUp />)
    }

    return (
        <div className="relative flex h-130 w-full items-center justify-center overflow-hidden bg-gray-950">
            <div className="relative flex h-130.5 items-center justify-center">
                <div
                    className="h-130.5 w-auto bg-[url('/images/promo/comedy-portal.jpg')] mask-[linear-gradient(to_right,transparent_0%,black_30%,black_70%,transparent_100%)] bg-contain bg-center bg-no-repeat mask-contain mask-no-repeat"
                    style={{
                        aspectRatio: '1440 / 522',
                    }}
                />
            </div>

            <div className="absolute inset-0 m-auto flex h-130.5 w-full items-center justify-start px-8 text-center md:max-w-360 md:px-12.5 md:text-left lg:px-25 xl:px-50">
                <section className="text-white md:w-150">
                    <h1 className="mb-6 text-4xl font-semibold md:text-6xl">Лучшие стендапы и&nbsp;популярные шоу</h1>
                    <p className="mb-12 text-lg">
                        С&nbsp;оценками, рецензиями и&nbsp;Вашей персональной историей просмотров.
                    </p>
                    <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start" data-nosnippet>
                        {isAuth ? null : (
                            <button
                                type="button"
                                className="h-12 cursor-pointer rounded-lg bg-white px-6 font-semibold text-gray-950 focus:outline-none"
                                onClick={handleOpenSignUpDialog}
                            >
                                Присоединиться
                            </button>
                        )}
                        <Link
                            href="/about"
                            className="flex h-12 cursor-pointer items-center justify-center rounded-lg border border-white px-6 font-semibold text-nowrap text-white"
                        >
                            Узнать больше
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    )
}
