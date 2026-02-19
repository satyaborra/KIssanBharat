
"use client"

import { FarmerProfile } from "./types"

const STORAGE_KEY = "kisan_farmer_profile"

export const defaultProfile: FarmerProfile = {
    id: "user_01",
    name: "Kisan",
    location: "Punjab",
    primaryCrop: "Wheat",
    farmSize: "5 acres",
    soilType: "Loamy",
    irrigation: "Flood", // Use valid union type
    language: "en",
    isSetup: false
}

export function getProfile(): FarmerProfile {
    if (typeof window === "undefined") return defaultProfile

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultProfile

    try {
        const parsed = JSON.parse(stored)
        return {
            ...defaultProfile,
            ...parsed // merge
        }
    } catch (e) {
        console.error("Failed to parse profile", e)
        return defaultProfile
    }
}

export function saveProfile(profile: FarmerProfile) {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
}

export function clearProfile() {
    if (typeof window === "undefined") return
    localStorage.removeItem(STORAGE_KEY)
}
