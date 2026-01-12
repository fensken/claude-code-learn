"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { MediaPlayer, MediaOutlet, MediaCommunitySkin } from "@vidstack/react"
import "vidstack/styles/defaults.css"
import "vidstack/styles/community-skin/video.css"

import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  File01Icon,
  Image01Icon,
  MusicNote01Icon,
  Video01Icon,
  LinkSquare01Icon,
  AlertCircleIcon,
} from "@hugeicons/core-free-icons"

const filePreviewVariants = cva(
  "relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground group/file-preview",
  {
    variants: {
      size: {
        default: "max-w-sm",
        sm: "max-w-xs",
        lg: "max-w-md",
        full: "w-full",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

type FileType = "image" | "audio" | "video" | "file"

interface FilePreviewProps
  extends Omit<React.ComponentProps<"div">, "children">,
    VariantProps<typeof filePreviewVariants> {
  /** URL of the file to preview */
  src: string
  /** File name to display */
  name?: string
  /** MIME type of the file (used to determine preview type) */
  mimeType?: string
  /** Optional link URL to attach to the file */
  href?: string
  /** Alt text for images */
  alt?: string
  /** Poster image for video */
  poster?: string
}

function getFileType(mimeType?: string, src?: string): FileType {
  if (mimeType) {
    if (mimeType.startsWith("image/")) return "image"
    if (mimeType.startsWith("audio/")) return "audio"
    if (mimeType.startsWith("video/")) return "video"
  }

  // Fallback: check file extension
  if (src) {
    const ext = src.split(".").pop()?.toLowerCase()
    if (["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "ico"].includes(ext || ""))
      return "image"
    if (["mp3", "wav", "ogg", "aac", "flac", "m4a"].includes(ext || ""))
      return "audio"
    if (["mp4", "webm", "mov", "avi", "mkv", "m3u8"].includes(ext || ""))
      return "video"
  }

  return "file"
}

function getFileIcon(type: FileType) {
  switch (type) {
    case "image":
      return Image01Icon
    case "audio":
      return MusicNote01Icon
    case "video":
      return Video01Icon
    default:
      return File01Icon
  }
}

function FilePreview({
  className,
  size,
  src,
  name,
  mimeType,
  href,
  alt,
  poster,
  ...props
}: FilePreviewProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false)
  const [imageError, setImageError] = React.useState(false)

  const fileType = React.useMemo(() => getFileType(mimeType, src), [mimeType, src])
  const icon = React.useMemo(() => getFileIcon(fileType), [fileType])
  const displayName = React.useMemo(
    () => name || src.split("/").pop() || "File",
    [name, src]
  )

  return (
    <div
      data-slot="file-preview"
      data-file-type={fileType}
      className={cn(filePreviewVariants({ size, className }))}
      {...props}
    >
      {/* Preview Content */}
      <div data-slot="file-preview-content" className="relative">
        {fileType === "image" && (
          <div className="relative bg-muted">
            {!imageLoaded && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-full animate-pulse bg-muted/50" />
              </div>
            )}
            {!imageError && (
              <img
                src={src}
                alt={alt || displayName}
                className="h-auto max-h-[60vh] w-full object-cover sm:max-h-[70vh]"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                loading="lazy"
              />
            )}
            {imageError && (
              <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
                <HugeiconsIcon
                  icon={AlertCircleIcon}
                  className="size-12 text-muted-foreground"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="text-sm text-muted-foreground">Failed to load image</p>
              </div>
            )}
            {/* Link moved to footer for better UX - allows image inspection without triggering navigation */}
          </div>
        )}

        {fileType === "audio" && (
          <div className="p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                <HugeiconsIcon
                  icon={MusicNote01Icon}
                  className="size-6 text-primary"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{displayName}</p>
                <p className="text-xs text-muted-foreground">Audio</p>
              </div>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Open ${displayName} in new tab`}
                >
                  <HugeiconsIcon
                    icon={LinkSquare01Icon}
                    className="size-4"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
            <audio
              src={src}
              controls
              className="w-full"
              preload="metadata"
              aria-label={displayName}
            >
              Your browser does not support the audio element.
            </audio>
          </div>
        )}

        {fileType === "video" && (
          <MediaPlayer
            src={src}
            viewType="video"
            crossorigin
            playsinline
            title={displayName}
            poster={poster}
            className="aspect-video w-full"
            aria-label={`Video player: ${displayName}`}
          >
            <MediaOutlet />
            <MediaCommunitySkin />
          </MediaPlayer>
        )}

        {fileType === "file" && (
          <a
            href={href || src}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-3 p-4 transition-colors hover:bg-muted/50",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            )}
            aria-label={`Download ${displayName}`}
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-muted">
              <HugeiconsIcon
                icon={icon}
                className="size-6 text-muted-foreground"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{displayName}</p>
              {mimeType && (
                <p className="text-xs text-muted-foreground">{mimeType}</p>
              )}
            </div>
            <HugeiconsIcon
              icon={LinkSquare01Icon}
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        )}
      </div>

      {/* Footer with name and link (for image/video types) */}
      {(fileType === "image" || fileType === "video") && (name || href) && (
        <div
          data-slot="file-preview-footer"
          className="flex items-center gap-2 border-t border-border px-3 py-2"
        >
          <HugeiconsIcon
            icon={icon}
            className="size-3.5 shrink-0 text-muted-foreground"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            {displayName}
          </span>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Open ${displayName} in new tab`}
            >
              <HugeiconsIcon
                icon={LinkSquare01Icon}
                className="size-3.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      )}
    </div>
  )
}

export { FilePreview, filePreviewVariants, type FilePreviewProps, type FileType }
