import { PlayIcon } from 'lucide-react'

// Stands inside a link or a button with the `group` class
export const ContentCoverPlayIcon = () => {
    return (
        <span className="flex size-16 items-center justify-center rounded-full bg-white/80 text-gray-950 shadow-lg transition-colors group-hover:bg-white sm:size-20">
            {/* The triangle looks centered in the circle only when moved a little to the right */}
            <PlayIcon size={32} fill="currentColor" className="translate-x-0.5" aria-hidden />
        </span>
    )
}
