"use client"

import * as React from "react"
import { useTheme } from "@/providers/theme-provider"
import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { SunIcon, MoonIcon, ComputerIcon } from "@hugeicons/core-free-icons"

const themes = ["system", "dark", "light"] as const

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()

  const cycleTheme = () => {
    const currentIndex = themes.indexOf(theme)
    const nextIndex = (currentIndex + 1) % themes.length
    setTheme(themes[nextIndex])
  }

  const icon = {
    system: ComputerIcon,
    dark: MoonIcon,
    light: SunIcon,
  }[theme]

  const label = {
    system: "System theme",
    dark: "Dark theme",
    light: "Light theme",
  }[theme]

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className={cn(
        "fixed bottom-4 right-4 z-50",
        "flex size-10 items-center justify-center rounded-full",
        "bg-card text-card-foreground ring-1 ring-border",
        "shadow-lg shadow-black/5",
        "transition-all duration-200",
        "hover:ring-foreground/20 hover:shadow-xl",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "active:scale-95",
        className
      )}
      aria-label={`Current: ${label}. Click to change theme.`}
      title={label}
    >
      <HugeiconsIcon
        icon={icon}
        strokeWidth={2}
        className="size-4 transition-transform duration-200"
      />
    </button>
  )
}
