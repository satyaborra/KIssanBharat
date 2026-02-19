"use client"

import { useState } from "react"
import { useProfile } from "@/lib/profile/context"
import { useLanguage } from "@/lib/i18n/language-context"
import { EditProfileWizard } from "./edit-profile-wizard"
import { User, MapPin, Sprout, Tractor, Edit2, ShieldCheck, Leaf } from "lucide-react"

export function ProfileScreen() {
    const { profile, isProfileComplete } = useProfile()
    const { t } = useLanguage()
    const [isEditing, setIsEditing] = useState(false)

    if (isEditing || !isProfileComplete) {
        if (!isProfileComplete && !isEditing) {
            // Auto-start editing if profile is empty
            // In a real app we might want a welcome screen first
        }
        return (
            <div className="p-4 md:p-8 h-full">
                <EditProfileWizard onComplete={() => setIsEditing(false)} />
            </div>
        )
    }

    return (
        <div className="p-4 md:p-8 space-y-6 pb-24">
            {/* Header Card */}
            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-[2rem] p-6 text-primary-foreground shadow-card relative overflow-hidden">
                <div className="relative z-10 flex flex-col items-center text-center gap-3">
                    <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/30 flex items-center justify-center text-4xl shadow-inner">
                        {profile.photoUrl ? (
                            <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
                        ) : (
                            <span>👤</span>
                        )}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">{profile.name || "Farmer"}</h2>
                        <p className="text-primary-foreground/80 flex items-center justify-center gap-1 text-sm">
                            <MapPin className="w-3 h-3" /> {profile.village}, {profile.district}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsEditing(true)}
                        className="mt-2 text-xs bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-full transition-colors font-medium flex items-center gap-1.5 backdrop-blur-sm"
                    >
                        <Edit2 className="w-3 h-3" /> {t("editProfile")}
                    </button>
                </div>

                {/* Decorative BG */}
                <div className="absolute top-[-50%] left-[-20%] w-[100%] h-[150%] bg-gradient-to-b from-white/10 to-transparent rotate-45 blur-2xl pointer-events-none" />
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Farm Details */}
                <div className="bg-card rounded-2xl p-5 border shadow-sm">
                    <div className="flex items-center gap-2 mb-4 text-muted-foreground uppercase tracking-wider text-xs font-bold">
                        <Leaf className="w-4 h-4" /> {t("farmDetails")}
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between border-b border-border/50 pb-2">
                            <span className="text-muted-foreground text-sm">{t("farmSize")}</span>
                            <span className="font-semibold">{profile.farmSize || "--"}</span>
                        </div>
                        <div className="flex justify-between border-b border-border/50 pb-2">
                            <span className="text-muted-foreground text-sm">{t("soilType")}</span>
                            <span className="font-semibold capitalize">{profile.soilType || "--"}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground text-sm">{t("waterSource")}</span>
                            <span className="font-semibold capitalize">{profile.waterSource || "--"}</span>
                        </div>
                    </div>
                </div>

                {/* Crop Info */}
                <div className="bg-card rounded-2xl p-5 border shadow-sm">
                    <div className="flex items-center gap-2 mb-4 text-muted-foreground uppercase tracking-wider text-xs font-bold">
                        <Sprout className="w-4 h-4" /> {t("cropDetails")}
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between border-b border-border/50 pb-2">
                            <span className="text-muted-foreground text-sm">{t("primaryCrop")}</span>
                            <span className="font-semibold capitalize text-primary">{profile.primaryCrop || "--"}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground text-sm">{t("farmingMethod")}</span>
                            <span className="font-semibold capitalize">{profile.farmingMethod || "--"}</span>
                        </div>
                    </div>
                </div>

                {/* Trust/Privacy Note */}
                <div className="col-span-1 md:col-span-2 bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 rounded-xl p-4 flex items-start gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>
                        {t("privacyNote") || "Your data is stored securely on your device. We use it only to provide better farming advice."}
                    </p>
                </div>
            </div>
        </div>
    )
}
