"use client"

import { useState } from "react"
import { Scheme } from "@/lib/schemes/data"
import { ChevronDown, Volume2, Globe, FileText, CheckCircle2 } from "lucide-react"
import { useVoice } from "@/lib/voice/voice-context"
import { useLanguage } from "@/lib/i18n/language-context"
import { cn } from "@/lib/utils"

interface SchemeCardProps {
    scheme: Scheme;
}

export function SchemeCard({ scheme }: SchemeCardProps) {
    const [expanded, setExpanded] = useState(false);
    const { speak } = useVoice();
    const { t } = useLanguage()

    const handleReadAloud = (e: React.MouseEvent) => {
        e.stopPropagation();
        const text = `
            ${scheme.name}. 
            ${scheme.description}
            Benefits include: ${scheme.benefits.slice(0, 2).join(". ")}.
            Apply by following these steps: ${scheme.process[0]}.
        `;
        speak(text);
    };

    return (
        <div
            className="group rounded-[2rem] bg-card border border-border shadow-card hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
            {/* Header / Summary */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-left p-5 flex flex-col gap-3"
            >
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <span className={cn(
                            "inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2",
                            scheme.category === 'financial' && "bg-green-100 text-green-700",
                            scheme.category === 'insurance' && "bg-amber-100 text-amber-700",
                            scheme.category === 'equipment' && "bg-blue-100 text-blue-700",
                            scheme.category === 'soil' && "bg-emerald-100 text-emerald-700",
                            scheme.category === 'loan' && "bg-indigo-100 text-indigo-700",
                            !['financial', 'insurance', 'equipment', 'soil', 'loan'].includes(scheme.category) && "bg-secondary text-secondary-foreground"
                        )}>
                            {scheme.category}
                        </span>
                        <h3 className="text-xl font-bold text-foreground leading-tight">{scheme.name}</h3>
                    </div>
                </div>

                <p className="text-muted-foreground text-sm font-medium leading-relaxed line-clamp-2">
                    {scheme.description}
                </p>

                <div className="flex items-center justify-between mt-1 pt-3 border-t border-border/50 w-full">
                    <div
                        onClick={handleReadAloud}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-colors cursor-pointer"
                    >
                        <Volume2 className="w-4 h-4" />
                        <span className="text-xs font-bold">{t("readDetails")}</span>
                    </div>

                    <ChevronDown className={cn(
                        "w-5 h-5 text-muted-foreground transition-transform duration-300",
                        expanded && "rotate-180"
                    )} />
                </div>
            </button>

            {/* Expanded Details */}
            {expanded && (
                <div className="bg-secondary/20 p-5 space-y-6 animate-in slide-in-from-top-2 duration-200">

                    {/* Key Sections */}
                    <div className="grid gap-6">

                        {/* Benefits */}
                        <div className="space-y-2">
                            <h4 className="flex items-center gap-2 font-bold text-primary">
                                <CheckCircle2 className="w-4 h-4" /> {t("benefits")}
                            </h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-foreground/80 pl-1">
                                {scheme.benefits.map((b, i) => (
                                    <li key={i}>{b}</li>
                                ))}
                            </ul>
                        </div>

                        {/* Documents */}
                        <div className="space-y-2">
                            <h4 className="flex items-center gap-2 font-bold text-primary">
                                <FileText className="w-4 h-4" /> {t("documentsNeeded")}
                            </h4>
                            <div className="flex flex-wrap gap-2 pt-1">
                                {scheme.documents.map((d, i) => (
                                    <span key={i} className="px-2 py-1 bg-background border rounded-md text-xs font-semibold text-muted-foreground">
                                        {d}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Process */}
                        <div className="space-y-2">
                            <h4 className="flex items-center gap-2 font-bold text-primary">
                                <Globe className="w-4 h-4" /> {t("howToApply")}
                            </h4>
                            <ol className="list-decimal list-inside space-y-1 text-sm text-foreground/80 pl-1">
                                {scheme.process.map((step, i) => (
                                    <li key={i}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    {scheme.officialLink && (
                        <a
                            href={scheme.officialLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full py-3 text-center rounded-xl bg-primary text-primary-foreground font-bold shadow-lg active:scale-95 transition-transform"
                        >
                            {t("openOfficialWebsite")}
                        </a>
                    )}
                </div>
            )}
        </div>
    )
}
