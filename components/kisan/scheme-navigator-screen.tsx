"use client"

<<<<<<< HEAD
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
=======
import { useState } from "react"
import { ChevronDown, Volume2, CheckCircle2, XCircle } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"

const schemes = [
  {
    id: "1",
    name: "PM-KISAN Samman Nidhi",
    summary: "Get Rs. 6,000 per year directly into your bank account in 3 installments.",
    eligible: true,
    details: [
      "All land-holding farmers are eligible",
      "Rs. 2,000 transferred every 4 months",
      "Register through Common Service Centre (CSC)",
      "Need Aadhaar card and bank account",
    ],
  },
  {
    id: "2",
    name: "Pradhan Mantri Fasal Bima Yojana",
    summary: "Protect your crops from natural disasters. Pay low premium, get full insurance.",
    eligible: true,
    details: [
      "Covers crop loss from floods, drought, pests",
      "Low premium: 2% for Kharif, 1.5% for Rabi",
      "Apply through bank or CSC before sowing season",
      "Both loanee and non-loanee farmers eligible",
    ],
  },
  {
    id: "3",
    name: "Soil Health Card Scheme",
    summary: "Get your soil tested for free and receive a health card with nutrient recommendations.",
    eligible: true,
    details: [
      "Free soil testing at government labs",
      "Card issued every 2 years",
      "Includes recommendations for fertilizers",
      "Available at nearest agriculture office",
    ],
  },
  {
    id: "4",
    name: "Kisan Credit Card (KCC)",
    summary: "Get easy farm loans at low interest rates. Quick processing with minimal paperwork.",
    eligible: false,
    details: [
      "Loan up to Rs. 3 lakh at 4% interest",
      "Personal accident insurance included",
      "Available at all commercial banks",
      "Need land ownership documents",
    ],
  },
  {
    id: "5",
    name: "National Mission on Micro Irrigation",
    summary: "Get 55-70% subsidy on drip and sprinkler irrigation systems for your farm.",
    eligible: true,
    details: [
      "Subsidy of 55% for general farmers",
      "70% subsidy for SC/ST and small farmers",
      "Apply through agriculture department",
      "Covers drip, sprinkler, and rain gun systems",
    ],
  },
]

export function SchemeNavigatorScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const { t } = useLanguage()

  return (
    <div className="flex flex-col gap-4 px-4 py-5">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-1">{t("availableSchemes")}</h3>
        <p className="text-sm text-muted-foreground">
          {t("govtPrograms")}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {schemes.map((scheme) => {
          const isExpanded = expandedId === scheme.id
          return (
            <div
              key={scheme.id}
              className="rounded-2xl bg-card border border-border shadow-sm overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : scheme.id)}
                className="flex items-start gap-3 w-full p-4 text-left active:bg-secondary/50 transition-colors"
                aria-expanded={isExpanded}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="text-base font-bold text-foreground">
                      {scheme.name}
                    </h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {scheme.summary}
                  </p>
                  <div className="mt-2">
                    {scheme.eligible ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-kisan-success text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t("eligible")}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-950/30 text-destructive text-xs font-bold">
                        <XCircle className="w-3.5 h-3.5" />
                        {t("notEligible")}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground shrink-0 mt-1 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 flex flex-col gap-3 border-t border-border pt-3">
                  {scheme.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <p className="text-sm text-foreground leading-relaxed">
                        {detail}
                      </p>
                    </div>
                  ))}
                  <button
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-[0.98] transition-transform mt-1"
                    aria-label={`Listen to guide for ${scheme.name}`}
                  >
                    <Volume2 className="w-4 h-4" />
                    {t("listenGuide")}
                  </button>
                </div>
              )}
            </div>
          )
        })}
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
      </div>
    </div>
  )
}
