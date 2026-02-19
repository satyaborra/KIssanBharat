export interface SoilHealthResult {
    soil_type: "clay" | "sandy" | "loamy" | "unknown";
    moisture_level: "low" | "medium" | "high";
    nutrient_status: "poor" | "moderate" | "rich";
    health_score: number; // 1-100
    recommendation: string;
}

export interface SoilHistoryItem extends SoilHealthResult {
    id: string;
    date: string;
    imageUrl?: string; // Optional: store base64 thumbnail
}
