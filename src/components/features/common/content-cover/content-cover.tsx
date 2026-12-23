import { ReactNode, useEffect, useRef, useState } from 'react'

import classNames from 'classnames'

import Link from 'next/link'

import { ContentSources } from '@/components/features/dialogs/content-sources/content-sources'
import { useDialog } from '@/components/providers/dialog-provider'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'
import { getPlatformUrl } from '@/utils/helpers/links'
import { useVisibleLinks } from '@/utils/hooks/use-visible-links'
import { ContentPlayback } from '@/utils/types/content'

import { ContentCoverPlayIcon } from './content-cover-play-icon'

const OVERLAY_CLASSES = 'group absolute inset-0 flex cursor-pointer items-center justify-center'

type ContentCoverProps = {
    // Shown on the image and gone once the video plays
    children?: ReactNode
    name: string
    image: string
    // Unknown while it is being checked, then there is no button yet
    playback?: ContentPlayback
    shouldPreload?: boolean
    className?: string
}

// The player loads only after a click: it is heavy and starts collecting data about the visitor
export const ContentCover = ({ children, name, image, playback, shouldPreload, className }: ContentCoverProps) => {
    const dialog = useDialog()
    const playerRef = useRef<HTMLIFrameElement>(null)
    const links = useVisibleLinks(playback?.type === 'links' ? playback.links : [])

    const [isPlaying, setIsPlaying] = useState(false)

    const label = `Смотреть «${name}» онлайн`
    const singleLinkUrl = links.length === 1 ? getPlatformUrl(links[0])?.href : undefined

    // The clicked button is gone, so the keyboard focus moves to the player that replaced it
    useEffect(() => {
        if (isPlaying) {
            playerRef.current?.focus({ preventScroll: true })
        }
    }, [isPlaying])

    const handlePlay = () => {
        setIsPlaying(true)
    }

    const handleOpenSourcesDialog = () => {
        dialog.open(<ContentSources name={name} links={links} />)
    }

    if (playback?.type === 'player' && isPlaying) {
        return (
            <iframe
                ref={playerRef}
                src={playback.embedUrl}
                title={`Видео «${name}»`}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                // YouTube refuses to play a video when it does not get the address of the site
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className={classNames('aspect-video w-full bg-gray-950', className)}
            />
        )
    }

    return (
        <div className="relative">
            <ImageWithFallback
                src={image}
                alt={name}
                width={800}
                height={450}
                preload={shouldPreload}
                className={classNames('aspect-video w-full object-cover align-top', className)}
            />

            {children}

            {playback?.type === 'player' || links.length > 1 ? (
                <button
                    type="button"
                    aria-label={label}
                    className={OVERLAY_CLASSES}
                    onClick={playback?.type === 'player' ? handlePlay : handleOpenSourcesDialog}
                >
                    <ContentCoverPlayIcon />
                </button>
            ) : null}

            {singleLinkUrl ? (
                <Link
                    href={singleLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} в новой вкладке`}
                    className={OVERLAY_CLASSES}
                >
                    <ContentCoverPlayIcon />
                </Link>
            ) : null}
        </div>
    )
}
