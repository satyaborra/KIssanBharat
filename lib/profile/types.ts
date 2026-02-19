export interface FarmerProfile {
    // Basic Info
    name: string;
    age?: string;
    gender?: "male" | "female" | "other";
    photoUrl?: string; // We'll store a local blob URL or placeholder

    // Farm Details
    state: string;
    district: string;
    village: string;
    farmSize: string; // Keep as string for easy input, e.g. "5 acres"
    soilType: string;
    waterSource: string;

    // Crop Information
    primaryCrop: string;
    secondaryCrop: string;
    cropSeason: string;
    farmingMethod: "organic" | "chemical" | "mixed";

    // Experience
    yearsOfExperience: string;
    equipment: string[]; // e.g. ["Tractor", "Sprayer"]
    irrigationMethod: string;

    // Preferences
    language: string;
    voiceEnabled: boolean;
    notificationsEnabled: boolean;
}

export const BLANK_PROFILE: FarmerProfile = {
    name: "",
    state: "",
    district: "",
    village: "",
    farmSize: "",
    soilType: "",
    waterSource: "",
    primaryCrop: "",
    secondaryCrop: "",
    cropSeason: "",
    farmingMethod: "mixed",
    yearsOfExperience: "",
    equipment: [],
    irrigationMethod: "",
    language: "en",
    voiceEnabled: true,
    notificationsEnabled: true,
};
