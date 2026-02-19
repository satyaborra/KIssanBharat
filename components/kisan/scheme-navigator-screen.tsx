"use client"

import { useState, useMemo } from "react"
import { Search, Mic, Filter, SlidersHorizontal, BookOpen } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { getSchemes, Scheme } from "@/lib/schemes/data"
import { SchemeCard } from "./scheme-card"
import { useVoice } from "@/lib/voice/voice-context"
import { cn } from "@/lib/utils"

export function SchemeNavigatorScreen() {
  const { t, language } = useLanguage()
  const { isListening, startListening, transcript } = useVoice()

  // State
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all')

  // Derived State: Filtered Schemes
  const filteredSchemes = useMemo(() => {
    // If voice is active and we have a transcript, it might auto-fill search
    // (This behavior depends on how we want to bind voice to this specific input. 
    // For now, let's keep it simple: manual search + category)

    const schemes = getSchemes(language);

    return schemes.filter(scheme => {
      const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
      const query = searchQuery.toLowerCase();
      const matchesSearch = scheme.name.toLowerCase().includes(query) ||
        scheme.description.toLowerCase().includes(query) ||
        scheme.benefits.some(b => b.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory, language]);

  const categories = [
    { id: 'all', label: t("all") },
    { id: 'financial', label: t("catFinancial") },
    { id: 'insurance', label: t("catInsurance") },
    { id: 'loan', label: t("catLoans") },
    { id: 'equipment', label: t("catEquipment") },
    { id: 'soil', label: t("catSoil") },
  ];

  return (
    <div className="flex flex-col h-full bg-background relative">

      {/* Header Section */}
      <div className="px-5 pt-6 pb-4 space-y-4 bg-background z-10 sticky top-0">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            {t("schemesTitle")}
          </h2>
          <p className="text-sm text-muted-foreground font-medium">
            {t("schemesSubtitle")}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-12 py-3.5 rounded-2xl bg-secondary/30 border-2 border-transparent focus:border-primary/20 focus:bg-background transition-all outline-none font-medium placeholder:text-muted-foreground/70"
            placeholder={t("searchSchemesPlaceholder")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={startListening}
            className={cn(
              "absolute inset-y-1.5 right-1.5 w-10 h-10 flex items-center justify-center rounded-xl transition-all",
              isListening ? "bg-red-500 text-white animate-pulse" : "hover:bg-secondary text-muted-foreground"
            )}
          >
            <Mic className="h-5 w-5" />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar -mx-5 px-5">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold border border-transparent transition-all",
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary/50 text-muted-foreground border-border hover:border-primary/30"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content List */}
      <div className="flex-1 overflow-y-auto px-5 pb-24 space-y-4">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map(scheme => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-center space-y-3 opacity-60">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{t("noSchemesFound")}</p>
              <p className="text-sm text-muted-foreground">{t("adjustFilters")}</p>
            </div>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all') }}
              className="text-primary font-bold text-sm hover:underline"
            >
              {t("clearFilters")}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
