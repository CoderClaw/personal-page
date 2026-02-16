import { useEffect, useMemo, useState } from 'react'

type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'personal-page-theme'

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null
  if (stored === 'dark' || stored === 'light') {
    return stored
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  // Optional: keeps context value referentially stable across renders; not strictly necessary.
  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return value
}

export type { ThemeMode }
