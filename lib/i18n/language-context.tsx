"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react"
import { translations, type Language } from "./translations"

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  hasSelectedLanguage: boolean
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const STORAGE_KEY = "kisan-language"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && stored in translations) {
      setLanguageState(stored as Language)
      setHasSelectedLanguage(true)
    }
    setIsHydrated(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    setHasSelectedLanguage(true)
    localStorage.setItem(STORAGE_KEY, lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key] ?? translations.en[key] ?? key
  }

  // Avoid flash of wrong language
  if (!isHydrated) {
    return null
  }

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t, hasSelectedLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
