'use client'

import { useEffect, useState } from 'react'

import Image from 'next/image'

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

type InstallPWAButtonProps = {
    width: number
    height: number
}

export const InstallPWAButton = ({ width, height }: InstallPWAButtonProps) => {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
    // Browser-only values are read after mount, so the server and the first client render match
    const [isIosBrowser, setIsIosBrowser] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs with the browser environment once
        setIsIosBrowser(isIos() && !isStandalone())

        const handleBeforeInstallPrompt = (event: Event) => {
            event.preventDefault()
            setDeferredPrompt(event as BeforeInstallPromptEvent)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }, [])

    const handleInstallApp = async () => {
        if (deferredPrompt) {
            await deferredPrompt.prompt()
            setDeferredPrompt(null)
            return
        }

        alert('Чтобы установить приложение, нажмите "Поделиться" → "На экран Домой"')
    }

    if (!isIosBrowser && !deferredPrompt) {
        return null
    }

    return (
        <button type="button" className="cursor-pointer" onClick={handleInstallApp}>
            <Image src="/images/pwa.svg" alt="Установить приложение Камеди Портал" width={width} height={height} />
        </button>
    )
}

const isIos = () => {
    return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase())
}

const isStandalone = () => {
    return 'standalone' in window.navigator && window.navigator.standalone === true
}
