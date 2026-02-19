
export interface CropStage {
    name: string;
    startDay: number;
    endDay: number;
    description: string;
    actions: string[];
}

export const CROP_DATA: Record<string, { stages: CropStage[], duration: number }> = {
    "Wheat": {
        duration: 120,
        stages: [
            { name: "Sowing", startDay: 0, endDay: 3, description: "Seed planting phase", actions: ["Ensure soil moisture", "Apply basal fertilizer"] },
            { name: "Germination", startDay: 4, endDay: 10, description: "Seeds sprouting", actions: ["Check for bird damage", "Light irrigation"] },
            { name: "Crown Root Initiation", startDay: 15, endDay: 25, description: "Critical root development", actions: ["Must irrigate now", "Apply Nitrogen"] },
            { name: "Tillering", startDay: 26, endDay: 45, description: "New shoots forming", actions: ["Monitor for weeds", "Maintain moisture"] },
            { name: "Jointing", startDay: 46, endDay: 65, description: "Stem elongation", actions: ["Check for rust disease", "Second irrigation"] },
            { name: "Flowering", startDay: 66, endDay: 85, description: "Pollination stage", actions: ["Avoid water stress", "No heavy sprays"] },
            { name: "Milking", startDay: 86, endDay: 105, description: "Grain filling", actions: ["Protect from birds", "Monitor for pests"] },
            { name: "Maturity", startDay: 106, endDay: 120, description: "Ready for harvest", actions: ["Stop irrigation", "Prepare for harvest"] }
        ]
    },
    "Rice (Paddy)": {
        duration: 130,
        stages: [
            { name: "Nursery", startDay: 0, endDay: 25, description: "Seedling preparation", actions: ["Maintain water level", "Protect seedlings"] },
            { name: "Transplanting", startDay: 26, endDay: 30, description: "Moving to main field", actions: ["Puddle field", "Plant 2-3 seedlings/hill"] },
            { name: "Active Tillering", startDay: 31, endDay: 55, description: "Rapid growth", actions: ["Apply Urea", "Maintain 5cm water"] },
            { name: "Panicle Initiation", startDay: 56, endDay: 75, description: "Reproductive start", actions: ["Critical water need", "Check stem borer"] },
            { name: "Flowering", startDay: 76, endDay: 90, description: "Grain formation", actions: ["Keep field wet", "Watch for blast disease"] },
            { name: "Ripening", startDay: 91, endDay: 130, description: "Grain hardening", actions: ["Drain water", "Harvest when 80% golden"] }
        ]
    },
    "Tomato": {
        duration: 90,
        stages: [
            { name: "Transplanting", startDay: 0, endDay: 10, description: "Moving seedlings", actions: ["Water immediately", "Shade if hot"] },
            { name: "Vegetative", startDay: 11, endDay: 30, description: "Leaf & branch growth", actions: ["Stake plants", "Apply N-P-K"] },
            { name: "Flowering", startDay: 31, endDay: 50, description: "Flowers appearing", actions: ["Reduce water slightly", "Spray micronutrients"] },
            { name: "Fruit Setting", startDay: 51, endDay: 70, description: "Green fruits forming", actions: ["Consistent watering", "Watch for borers"] },
            { name: "Harvesting", startDay: 71, endDay: 90, description: "Fruits ripening", actions: ["Pick red fruits", "Market immediately"] }
        ]
    },
    "Cotton": {
        duration: 150,
        stages: [
            { name: "Germination", startDay: 0, endDay: 10, description: "Seedling emergence", actions: ["Check plant population", "Gap filling"] },
            { name: "Vegetative", startDay: 11, endDay: 45, description: "Leaf growth", actions: ["Weeding", "Thinning"] },
            { name: "Square Formation", startDay: 46, endDay: 70, description: "Buds forming", actions: ["Watch for bollworm", "Irrigate"] },
            { name: "Flowering", startDay: 71, endDay: 95, description: "White/Pink flowers", actions: ["Apply fertilizer", "Monitor pests"] },
            { name: "Boll Development", startDay: 96, endDay: 130, description: "Bolls growing", actions: ["Avoid water logging", "Last irrigation"] },
            { name: "Bursting", startDay: 131, endDay: 150, description: "Cotton ready", actions: ["Clean picking", "Store dry"] }
        ]
    }
};

export function calculateGrowthStatus(cropName: string, sowingDate: string) {
    const crop = CROP_DATA[cropName];
    if (!crop) return null;

    const start = new Date(sowingDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - start.getTime());
    const daysElapsed = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Find current stage
    let currentStage = crop.stages[crop.stages.length - 1];
    let nextStage = null;

    for (let i = 0; i < crop.stages.length; i++) {
        if (daysElapsed <= crop.stages[i].endDay) {
            currentStage = crop.stages[i];
            nextStage = crop.stages[i + 1] || null;
            break;
        }
    }

    const progress = Math.min(100, Math.round((daysElapsed / crop.duration) * 100));

    // "AI" Insights based on stage
    let insight = {
        status: "Healthy",
        risk: "Low",
        message: `Your crop is in the ${currentStage.name} stage.`,
        action: currentStage.actions[0] || "Monitor regularly.",
        color: "text-kisan-success"
    };

    // Add simple logic for variation
    if (daysElapsed > crop.duration) {
        insight.status = "Completed";
        insight.message = "Crop cycle completed.";
        insight.action = "Plan for next season.";
        insight.color = "text-muted-foreground";
    }

    return {
        daysElapsed,
        progress,
        currentStage,
        nextStage,
        insight,
        totalDuration: crop.duration
    };
}
