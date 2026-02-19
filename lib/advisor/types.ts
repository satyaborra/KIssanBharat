
export type Crop = "Wheat" | "Rice" | "Cotton" | "Sugarcane" | "Maize" | "Tomato" | "Potato" | "Other"
export type SoilType = "Clay" | "Sandy" | "Loamy" | "Black" | "Red"
export type IrrigationMethod = "Drip" | "Sprinkler" | "Flood" | "Rainfed"

export interface FarmerProfile {
    id: string
    name: string
    location: string // City/District
    primaryCrop: Crop
    farmSize: string // e.g. "2 acres"
    soilType: SoilType
    irrigation: IrrigationMethod
    language: string
    isSetup: boolean
}

export type AlertType = "weather" | "pest" | "disease" | "market" | "general"
export type Urgency = "low" | "medium" | "high" | "critical"

export interface AdvisorAlert {
    id: string
    type: AlertType
    title: string
    message: string
    urgency: Urgency
    date: string
    action?: string
}

export interface DailyTask {
    id: string
    title: string
    description: string
    completed: boolean
    date: string
}

export interface ChatMessage {
    id: string
    role: "user" | "assistant" | "system"
    content: string
    audioUrl?: string // For TTS/STT playback
    timestamp: number
    isEmergency?: boolean
}

export interface CropPlan {
    stage: string
    weekNumber: number
    focus: string
    tasks: string[]
    nutrients: string[]
}
