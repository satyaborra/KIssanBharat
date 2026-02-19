"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { FarmerProfile, BLANK_PROFILE } from "./types"
import { useToast } from "@/components/ui/use-toast"

interface ProfileContextType {
    profile: FarmerProfile
    updateProfile: (updates: Partial<FarmerProfile>) => void
    saveProfile: () => void
    isProfileComplete: boolean
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
    const [profile, setProfile] = useState<FarmerProfile>(BLANK_PROFILE)
    const { toast } = useToast()
    const [isLoaded, setIsLoaded] = useState(false)

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem("kisan-profile")
        if (saved) {
            try {
                setProfile({ ...BLANK_PROFILE, ...JSON.parse(saved) })
            } catch (e) {
                console.error("Failed to parse profile", e)
            }
        }
        setIsLoaded(true)
    }, [])

    // Auto-save to local storage whenever profile changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("kisan-profile", JSON.stringify(profile))
        }
    }, [profile, isLoaded])

    const updateProfile = (updates: Partial<FarmerProfile>) => {
        setProfile((prev) => ({ ...prev, ...updates }))
    }

    const saveProfile = () => {
        // State update in updateProfile triggers useEffect to save to localStorage
        toast({
            title: "Profile Saved",
            description: "Your farm details have been updated."
        })
    }

    const isProfileComplete = !!(profile.name && profile.village && profile.primaryCrop)

    return (
        <ProfileContext.Provider
            value={{
                profile,
                updateProfile,
                saveProfile,
                isProfileComplete
            }}
        >
            {children}
        </ProfileContext.Provider>
    )
}

export function useProfile() {
    const context = useContext(ProfileContext)
    if (context === undefined) {
        throw new Error("useProfile must be used within a ProfileProvider")
    }
    return context
}
