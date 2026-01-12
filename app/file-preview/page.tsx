"use client"

import { Example, ExampleWrapper } from "@/components/example"
import { FilePreview } from "@/components/ui/file-preview"

export default function FilePreviewPage() {
  return (
    <ExampleWrapper>
      <ImageExample />
      <VideoExample />
      <AudioExample />
      <GenericFileExample />
      <SizeVariantsExample />
      <ErrorStateExample />
    </ExampleWrapper>
  )
}

function ImageExample() {
  return (
    <Example title="Image Preview" className="items-center justify-center">
      <FilePreview
        src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=800&auto=format&fit=crop"
        name="unsplash-photo.jpg"
        mimeType="image/jpeg"
        href="https://unsplash.com"
        alt="Abstract colorful shapes"
      />
    </Example>
  )
}

function VideoExample() {
  return (
    <Example title="Video Preview" className="items-center justify-center">
      <FilePreview
        src="https://stream.mux.com/VZtzUzGRv02OhRnZCxcNg49OilvolTqdnFLEqBsTwaxU/low.mp4"
        name="sample-video.mp4"
        mimeType="video/mp4"
        poster="https://image.mux.com/VZtzUzGRv02OhRnZCxcNg49OilvolTqdnFLEqBsTwaxU/thumbnail.webp"
        href="https://mux.com"
      />
    </Example>
  )
}

function AudioExample() {
  return (
    <Example title="Audio Preview" className="items-center justify-center">
      <FilePreview
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        name="SoundHelix-Song-1.mp3"
        mimeType="audio/mpeg"
        href="https://soundhelix.com"
      />
    </Example>
  )
}

function GenericFileExample() {
  return (
    <Example title="Generic File Preview" className="items-center justify-center gap-4">
      <FilePreview
        src="/documents/report.pdf"
        name="annual-report-2024.pdf"
        mimeType="application/pdf"
        href="/documents/report.pdf"
      />
      <FilePreview
        src="/files/data.json"
        name="config.json"
        mimeType="application/json"
      />
      <FilePreview
        src="/files/archive.zip"
        name="project-backup.zip"
        mimeType="application/zip"
      />
    </Example>
  )
}

function SizeVariantsExample() {
  return (
    <Example
      title="Size Variants"
      className="flex-row flex-wrap items-start justify-center gap-4"
    >
      <div className="flex flex-col gap-2">
        <span className="text-muted-foreground text-xs">Small</span>
        <FilePreview
          size="sm"
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
          name="thumbnail.png"
          mimeType="image/png"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-muted-foreground text-xs">Default</span>
        <FilePreview
          size="default"
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
          name="medium-image.png"
          mimeType="image/png"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-muted-foreground text-xs">Large</span>
        <FilePreview
          size="lg"
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop"
          name="large-image.png"
          mimeType="image/png"
        />
      </div>
    </Example>
  )
}

function ErrorStateExample() {
  return (
    <Example title="Error State (Broken Image)" className="items-center justify-center">
      <FilePreview
        src="https://example.com/non-existent-image.jpg"
        name="broken-image.jpg"
        mimeType="image/jpeg"
      />
    </Example>
  )
}
