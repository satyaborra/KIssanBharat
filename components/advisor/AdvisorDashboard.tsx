
"use client"

import { useEffect, useState } from "react"
import { getProfile, saveProfile } from "@/lib/advisor/profile-store"
import { FarmerProfile, AdvisorAlert, DailyTask } from "@/lib/advisor/types"
import { ProfileSetup } from "./ProfileSetup"
import { AlertCard } from "./AlertCard"
import { DailyTaskCard } from "./DailyTaskCard"
import { Loader2, Settings, Wheat, MessageSquare, AlertTriangle, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"

// We will add the Chat component import later
import { AdvisorChat } from "./AdvisorChat"
import { useLanguage } from "@/lib/i18n/language-context"

export function AdvisorDashboard() {
    const [profile, setProfile] = useState<FarmerProfile | null>(null)
    const [loading, setLoading] = useState(true)
    const [alerts, setAlerts] = useState<AdvisorAlert[]>([])
    const [tasks, setTasks] = useState<DailyTask[]>([])
    const { t } = useLanguage()

    // For now, toggle between Dashboard and Chat
    const [view, setView] = useState<"dashboard" | "chat">("dashboard")

    useEffect(() => {
        const loaded = getProfile()
        setProfile(loaded)
        if (loaded.isSetup) {
            fetchData(loaded)
        }
        setLoading(false)
    }, [])

    const fetchData = async (p: FarmerProfile) => {
        try {
            const res = await fetch('/api/advisor/recommendations', {
                method: 'POST',
                body: JSON.stringify({ profile: p })
            })
            const data = await res.json()
            setAlerts(data.alerts)
            setTasks(data.tasks)
        } catch (e) {
            console.error(e)
        }
    }

    const handleSaveProfile = (newProfile: FarmerProfile) => {
        saveProfile(newProfile)
        setProfile(newProfile)
        fetchData(newProfile)
    }

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
    }

    if (loading) return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>

    if (!profile?.isSetup) {
        return <div className="p-4"><ProfileSetup onSave={handleSaveProfile} /></div>
    }

    // Chat View - Enhanced
    if (view === "chat") {
        return (
            <div className="fixed inset-0 z-50 bg-background flex flex-col h-full animate-enter">
                <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-10">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setView("dashboard")}
                        className="rounded-full hover:bg-muted"
                    >
                        <span className="text-xl">←</span>
                    </Button>
                    <div>
                        <h2 className="font-bold text-lg">{t("kisanExpert") || "Kisan Expert"}</h2>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-xs text-muted-foreground">{t("online")}</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1 overflow-hidden relative">
                    <AdvisorChat profile={profile} />
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-full pb-24 px-4 pt-6 space-y-8 animate-enter">
            {/* Header & Status Card */}
            <header className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground tracking-tight">{t("yourFarm")}</h1>
                        <p className="text-muted-foreground font-medium">{t("overviewFor")} {profile.location}</p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setProfile({ ...profile, isSetup: false })}
                        className="rounded-full bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground"
                    >
                        <Settings className="w-5 h-5" />
                    </Button>
                </div>

                {/* Premium Status Card */}
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 p-6 border border-green-100/50 dark:border-green-900/50 shadow-card">
                    <div className="flex items-start justify-between relative z-10">
                        <div>
                            <span className="inline-block px-3 py-1 bg-white/60 dark:bg-black/20 backdrop-blur-sm rounded-full text-xs font-bold text-green-700 dark:text-green-300 mb-2">
                                {t("activeCrop")}
                            </span>
                            <h2 className="text-4xl font-extrabold text-green-900 dark:text-green-100 mb-1">
                                {t(profile.primaryCrop.toLowerCase()) || profile.primaryCrop}
                            </h2>
                            <p className="text-green-700 dark:text-green-300 font-medium opacity-90">
                                {profile.soilType} Soil • {profile.farmSize}
                            </p>
                        </div>
                        <div className="bg-white/40 dark:bg-white/10 p-4 rounded-2xl backdrop-blur-md shadow-sm">
                            <Wheat className="w-8 h-8 text-green-700 dark:text-green-300" />
                        </div>
                    </div>
                    {/* Decor */}
                    <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                        <Wheat className="w-48 h-48 text-green-800" />
                    </div>
                </div>
            </header>

            {/* Quick Action: Chat */}
            <button
                onClick={() => setView("chat")}
                className="w-full relative group overflow-hidden rounded-[2rem] bg-primary p-6 text-primary-foreground shadow-fab transition-transform active:scale-[0.98]"
            >
                <div className="relative z-10 flex items-center justify-between">
                    <div className="text-left">
                        <h3 className="text-xl font-bold">{t("askExpert")}</h3>
                        <p className="opacity-90 text-sm mt-1">{t("getAdvice")}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-full">
                        <MessageSquare className="w-6 h-6" />
                    </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:animate-shimmer" />
            </button>

            {/* Alerts Section */}
            <section className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold text-lg text-foreground">{t("activeAlerts")}</h3>
                </div>
                <div className="space-y-3">
                    {alerts.length > 0 ? alerts.map(a => (
                        <AlertCard key={a.id} alert={a} />
                    )) : (
                        <div className="p-6 rounded-[1.5rem] bg-card/50 border border-dashed border-border text-center text-muted-foreground">
                            <p>{t("noAlerts")}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Daily Tasks */}
            <section className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                    <Activity className="w-5 h-5 text-blue-500" />
                    <h3 className="font-bold text-lg text-foreground">{t("todaysTasks")}</h3>
                </div>
                <div className="space-y-3">
                    {tasks.length > 0 ? tasks.map(t => (
                        <DailyTaskCard key={t.id} task={t} onToggle={toggleTask} />
                    )) : (
                        <div className="p-6 rounded-[1.5rem] bg-card/50 border border-dashed border-border text-center text-muted-foreground">
                            <p>{t("allTasksCompleted")}</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
