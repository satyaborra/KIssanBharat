
"use client"

import { AdvisorAlert } from "@/lib/advisor/types"
import { AlertTriangle, CloudRain, Bug, Activity } from "lucide-react"

export function AlertCard({ alert }: { alert: AdvisorAlert }) {
    const getIcon = () => {
        switch (alert.type) {
            case "weather": return <CloudRain className="w-5 h-5 text-blue-500" />
            case "pest": return <Bug className="w-5 h-5 text-amber-500" />
            case "disease": return <Activity className="w-5 h-5 text-red-500" />
            default: return <AlertTriangle className="w-5 h-5 text-gray-500" />
        }
    }

    const getBgColor = () => {
        switch (alert.urgency) {
            case "high": return "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900"
            case "medium": return "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900"
            default: return "bg-card border-border"
        }
    }

    return (
        <div className={`p-4 rounded-xl border ${getBgColor()} flex items-start gap-3 shadow-sm`}>
            <div className="mt-1">{getIcon()}</div>
            <div>
                <h4 className="font-semibold text-sm">{alert.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
            </div>
        </div>
    )
}
