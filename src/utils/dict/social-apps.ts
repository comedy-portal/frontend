import { SocialApp } from '@/utils/enums/common'

type SocialAppItem = {
    app: SocialApp
    label: string
    // The profile link is this address followed by the username
    url: string
    icon: string
}

// The order of the settings list and the profile sidebar
export const socialAppsDict: SocialAppItem[] = [
    { app: SocialApp.TELEGRAM, label: 'Telegram', url: 'https://t.me/', icon: '/icons/brand/telegram.svg' },
    { app: SocialApp.YOUTUBE, label: 'YouTube', url: 'https://www.youtube.com/@', icon: '/icons/brand/youtube.svg' },
    { app: SocialApp.TIKTOK, label: 'TikTok', url: 'https://www.tiktok.com/@', icon: '/icons/brand/tiktok.svg' },
    {
        app: SocialApp.INSTAGRAM,
        label: 'Instagram',
        url: 'https://www.instagram.com/',
        icon: '/icons/brand/instagram.svg',
    },
    { app: SocialApp.THREADS, label: 'Threads', url: 'https://www.threads.com/@', icon: '/icons/brand/threads.svg' },
    { app: SocialApp.X, label: 'X', url: 'https://x.com/', icon: '/icons/brand/x.svg' },
    { app: SocialApp.FACEBOOK, label: 'Facebook', url: 'https://www.facebook.com/', icon: '/icons/brand/facebook.svg' },
]
