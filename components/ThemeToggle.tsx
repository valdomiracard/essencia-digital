"use client"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Debug para verificar se está funcionando
  useEffect(() => {
    if (mounted) {
      console.log("🎨 ThemeToggle - Tema atual:", theme)
    }
  }, [theme, mounted])

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full border border-border bg-transparent" />
    )
  }

  const isDark = theme === "dark"

  const toggleTheme = () => {
    console.log("🔄 ThemeToggle - Mudando para:", isDark ? "light" : "dark")
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      aria-label={`Alternar para tema ${isDark ? 'claro' : 'escuro'}`}
      aria-pressed={isDark}
      className="p-2 rounded-full border border-border bg-background hover:bg-accent transition-colors flex items-center justify-center w-10 h-10 relative overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isDark ? "dark" : "light"}
          initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-foreground" />
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Efeito de brilho - mantido igual */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: isDark ? "100%" : "-100%" }}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  )
}