"use client"

import * as React from "react"
import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const accentColors = [
  { name: "Blue", value: "blue", class: "theme-blue" },
  { name: "Green", value: "green", class: "theme-green" },
  { name: "Purple", value: "purple", class: "theme-purple" },
  { name: "Orange", value: "orange", class: "theme-orange" },
  { name: "Pink", value: "pink", class: "theme-pink" },
]

export function AccentColorPicker() {
  const [accentColor, setAccentColor] = React.useState<string>("blue")
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("accent-color") || "blue"
    setAccentColor(saved)
    document.documentElement.className = document.documentElement.className
      .split(" ")
      .filter((c) => !c.startsWith("theme-"))
      .concat(`theme-${saved}`)
      .join(" ")
  }, [])

  const handleColorChange = (color: string) => {
    setAccentColor(color)
    localStorage.setItem("accent-color", color)
    document.documentElement.className = document.documentElement.className
      .split(" ")
      .filter((c) => !c.startsWith("theme-"))
      .concat(`theme-${color}`)
      .join(" ")
  }

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" className="h-10 w-10">
        <Palette className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Pick accent color</span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="h-10 w-10">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Pick accent color</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {accentColors.map((color) => (
        <DropdownMenuItem
          key={color.value}
          onClick={() => handleColorChange(color.value)}
          className={accentColor === color.value ? "bg-accent" : ""}
        >
          <div className="flex items-center gap-2">
            <div
              className={`h-4 w-4 rounded-full border border-border ${
                color.value === "blue" ? "bg-blue-500" :
                color.value === "green" ? "bg-green-500" :
                color.value === "purple" ? "bg-purple-500" :
                color.value === "orange" ? "bg-orange-500" :
                "bg-pink-500"
              }`}
            />
            {color.name}
          </div>
        </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

