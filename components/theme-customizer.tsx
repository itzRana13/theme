"use client"

import * as React from "react"
import { Palette, Settings2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const accentColors = [
  { name: "Blue", value: "blue", class: "theme-blue" },
  { name: "Green", value: "green", class: "theme-green" },
  { name: "Purple", value: "purple", class: "theme-purple" },
  { name: "Orange", value: "orange", class: "theme-orange" },
  { name: "Pink", value: "pink", class: "theme-pink" },
]

const backgroundColors = [
  { name: "Default", value: "default" },
  { name: "Light Gray", value: "gray-light" },
  { name: "Warm Beige", value: "beige" },
  { name: "Cool White", value: "white" },
  { name: "Soft Blue", value: "blue-bg" },
  { name: "Soft Pink", value: "pink-bg" },
]

const textColors = [
  { name: "Default", value: "default" },
  { name: "Dark", value: "dark" },
  { name: "Blue", value: "blue-text" },
  { name: "Purple", value: "purple-text" },
  { name: "Green", value: "green-text" },
]

export function ThemeCustomizer() {
  const [accentColor, setAccentColor] = React.useState<string>("blue")
  const [bgColor, setBgColor] = React.useState<string>("default")
  const [textColor, setTextColor] = React.useState<string>("default")
  const [mounted, setMounted] = React.useState(false)
  const [isOpen, setIsOpen] = React.useState(false)

  const applyTheme = React.useCallback((accent: string, bg: string, text: string) => {
    const html = document.documentElement
    
    // Remove existing theme classes
    html.className = html.className
      .split(" ")
      .filter((c) => !c.startsWith("theme-") && !c.startsWith("bg-") && !c.startsWith("text-"))
      .join(" ")
    
    // Apply accent color
    html.classList.add(`theme-${accent}`)
    
    // Apply background
    if (bg !== "default") {
      html.classList.add(`bg-${bg}`)
    }
    
    // Apply text color
    if (text !== "default") {
      html.classList.add(`text-${text}`)
    }
  }, [])

  const handleAccentChange = React.useCallback((color: string) => {
    setAccentColor(color)
    localStorage.setItem("accent-color", color)
    applyTheme(color, bgColor, textColor)
  }, [bgColor, textColor, applyTheme])

  const handleBgChange = React.useCallback((bg: string) => {
    setBgColor(bg)
    localStorage.setItem("bg-color", bg)
    applyTheme(accentColor, bg, textColor)
  }, [accentColor, textColor, applyTheme])

  const handleTextChange = React.useCallback((text: string) => {
    setTextColor(text)
    localStorage.setItem("text-color", text)
    applyTheme(accentColor, bgColor, text)
  }, [accentColor, bgColor, applyTheme])

  // Initialize theme from localStorage
  React.useEffect(() => {
    setMounted(true)
    const savedAccent = localStorage.getItem("accent-color") || "blue"
    const savedBg = localStorage.getItem("bg-color") || "default"
    const savedText = localStorage.getItem("text-color") || "default"
    
    setAccentColor(savedAccent)
    setBgColor(savedBg)
    setTextColor(savedText)
    
    applyTheme(savedAccent, savedBg, savedText)
  }, [applyTheme])

  // Handle click outside to close panel
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (isOpen && !target.closest('.theme-customizer-panel') && !target.closest('button[aria-label="Customize theme"]')) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" className="h-10 w-10">
        <Settings2 className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Customize theme</span>
      </Button>
    )
  }

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="h-10 w-10"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Customize theme"
      >
        <Settings2 className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Customize theme</span>
      </Button>

      {isOpen && (
        <div className="fixed right-4 top-20 z-50 w-80 theme-customizer-panel">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Theme Customizer
              </CardTitle>
              <CardDescription>
                Customize colors and appearance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Accent Color */}
              <div>
                <label className="text-sm font-medium mb-2 block">Accent Color</label>
                <div className="flex gap-2 flex-wrap">
                  {accentColors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => handleAccentChange(color.value)}
                      className={`h-8 w-8 rounded-full border-2 transition-all ${
                        accentColor === color.value
                          ? "border-primary scale-110"
                          : "border-border hover:border-primary/50"
                      } ${
                        color.value === "blue" ? "bg-blue-500" :
                        color.value === "green" ? "bg-green-500" :
                        color.value === "purple" ? "bg-purple-500" :
                        color.value === "orange" ? "bg-orange-500" :
                        "bg-pink-500"
                      }`}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Background Color */}
              <div>
                <label className="text-sm font-medium mb-2 block">Background</label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      {backgroundColors.find(b => b.value === bgColor)?.name || "Default"}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {backgroundColors.map((bg) => (
                      <DropdownMenuItem
                        key={bg.value}
                        onClick={() => handleBgChange(bg.value)}
                        className={bgColor === bg.value ? "bg-accent" : ""}
                      >
                        {bg.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Text/Heading Color */}
              <div>
                <label className="text-sm font-medium mb-2 block">Heading Color</label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full justify-start">
                      {textColors.find(t => t.value === textColor)?.name || "Default"}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {textColors.map((text) => (
                      <DropdownMenuItem
                        key={text.value}
                        onClick={() => handleTextChange(text.value)}
                        className={textColor === text.value ? "bg-accent" : ""}
                      >
                        {text.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  handleAccentChange("blue")
                  handleBgChange("default")
                  handleTextChange("default")
                }}
              >
                Reset to Default
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
