'use client'

import { ArrowRightIcon, XIcon } from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'

import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { getTripadvancerBannerClosed, setTripadvancerBannerClosed } from '@/utils/redux/features/app-slice'
import { useAppDispatch, useAppSelector } from '@/utils/redux/hooks'
import { internalAPI } from '@/utils/redux/services/internal/internal.api'

export const TripadvancerBanner = () => {
    const isRehydrated = useIsRehydrated()

    const isClosed = useAppSelector(getTripadvancerBannerClosed)
    const { data, isLoading } = internalAPI.useGetEdgeGeoQuery()
    const dispatch = useAppDispatch()

    const handleCloseBanner = () => {
        dispatch(setTripadvancerBannerClosed(true))
    }

    if (!isRehydrated || isLoading || isClosed || data?.countryCode?.toUpperCase() === 'RU') {
        return null
    }

    // Above the header (z-40), whose background continues upwards and would cover the banner
    return (
        <div
            className="bg-tripadvancer relative z-41 flex h-8 items-center px-6 sm:justify-center sm:px-0"
            data-nosnippet
        >
            <Link
                href="https://tripadvancer.com?utm_source=comedy_portal"
                className="flex items-center gap-x-4"
                target="_blank"
                rel="noreferrer"
            >
                <Image
                    src="/images/tripadvancer.png"
                    alt="Tripadvancer"
                    width={288}
                    height={32}
                    className="absolute top-0 left-0 z-0 opacity-50 md:static md:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-x-1 whitespace-nowrap text-white">
                    <span className="hidden sm:block">Ваш журнал путешествий на</span> <strong>Tripadvancer</strong>
                    <ArrowRightIcon size={16} />
                </span>
            </Link>

            <button
                type="button"
                aria-label="Закрыть"
                className="touch-area absolute top-2 right-2 h-4 w-4 cursor-pointer text-white lg:top-1/2 lg:right-4 lg:-translate-y-1/2"
                onClick={handleCloseBanner}
            >
                <XIcon size={16} />
            </button>
        </div>
    )
}
