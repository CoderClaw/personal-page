import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type LanguageCode } from './content'

type LanguageContextValue = {
  language: LanguageCode
  setLanguage: (lang: LanguageCode) => void
  copy: (typeof content)[LanguageCode]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const LANGUAGE_STORAGE_KEY = 'personal-page-language'

const getInitialLanguage = (): LanguageCode => {
  if (typeof window === 'undefined') {
    return 'en'
  }
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null
  if (stored === 'en' || stored === 'es') {
    return stored
  }
  return 'en'
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<LanguageCode>(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    document.documentElement.setAttribute('lang', language)
  }, [language])

  // Optional: keeps context value referentially stable; safe to remove if preferred.
  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage,
      copy: content[language]
    }
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
