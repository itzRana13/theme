"use client"

import { useEffect } from "react"

export function ThemeInitializer() {
  useEffect(() => {
    // Initialize theme preferences from localStorage
    const savedAccentColor = localStorage.getItem("accent-color") || "blue"
    const savedBgColor = localStorage.getItem("bg-color") || "default"
    const savedTextColor = localStorage.getItem("text-color") || "default"
    const htmlElement = document.documentElement
    
    // Remove existing theme classes
    htmlElement.className = htmlElement.className
      .split(" ")
      .filter((c) => !c.startsWith("theme-") && !c.startsWith("bg-") && !c.startsWith("text-"))
      .join(" ")
    
    // Apply saved theme classes
    htmlElement.classList.add(`theme-${savedAccentColor}`)
    if (savedBgColor !== "default") {
      htmlElement.classList.add(`bg-${savedBgColor}`)
    }
    if (savedTextColor !== "default") {
      htmlElement.classList.add(`text-${savedTextColor}`)
    }
  }, [])

  return null
}

