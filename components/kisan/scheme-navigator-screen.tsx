"use client"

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
      </div>
    </div>
  )
}
