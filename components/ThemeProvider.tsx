"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light" // ✅ Mude para light como padrão
      enableSystem={false} // ✅ Desative system para evitar conflitos
      disableTransitionOnChange={false}
      storageKey="meublog-theme" // ✅ Chave única para localStorage
    >
      {children}
    </NextThemesProvider>
  )
}