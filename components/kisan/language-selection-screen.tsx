"use client"

import { useState } from "react"
import { Leaf, Check } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { languageMeta, type Language } from "@/lib/i18n/translations"

const languageOrder: Language[] = ["te", "en", "ta", "hi", "ml"]

export function LanguageSelectionScreen() {
  const { language, setLanguage, t } = useLanguage()
  const [selected, setSelected] = useState<Language>(language)
  const [isExiting, setIsExiting] = useState(false)

  const handleContinue = () => {
    setIsExiting(true)
    setLanguage(selected)
  }

  return (
    <div
      className={`flex flex-col min-h-[100dvh] max-w-md mx-auto bg-background transition-opacity duration-300 ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col items-center pt-12 pb-8 px-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-6">
          <Leaf className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-foreground text-center text-balance">
          {t("chooseLang")}
        </h1>
        <p className="text-base text-muted-foreground text-center mt-2 text-balance">
          {t("chooseLangSub")}
        </p>
      </div>

      {/* Language List */}
      <div className="flex-1 px-5">
        <div className="flex flex-col gap-3">
          {languageOrder.map((lang) => {
            const meta = languageMeta[lang]
            const isSelected = selected === lang

            return (
              <button
                key={lang}
                onClick={() => setSelected(lang)}
                className={`flex items-center gap-4 w-full p-4 rounded-2xl border-2 transition-all active:scale-[0.98] text-left ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/30"
                }`}
                aria-label={`${meta.english} language`}
                aria-pressed={isSelected}
              >
                {/* Language text */}
                <div className="flex-1 min-w-0">
                  <p className="text-xl font-bold text-foreground">
                    {meta.native}
                  </p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {meta.english}
                  </p>
                </div>

                {/* Checkmark */}
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-transparent"
                  }`}
                >
                  <Check className="w-5 h-5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="px-5 pb-8 pt-6">
        <button
          onClick={handleContinue}
          className="flex items-center justify-center w-full py-4 rounded-2xl bg-primary text-primary-foreground text-lg font-bold shadow-lg active:scale-[0.98] transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        >
          {t("continueBtn")}
        </button>
      </div>
    </div>
  )
}
