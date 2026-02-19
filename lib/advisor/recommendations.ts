
import { AdvisorAlert, DailyTask, CropPlan, FarmerProfile } from "./types"

export function generateDailyTasks(profile: FarmerProfile): DailyTask[] {
    const tasks: DailyTask[] = []

    // Simple logic based on crop
    if (profile.primaryCrop === "Wheat") {
        tasks.push({
            id: "t1",
            title: "Check for aphids",
            description: "Inspect lower leaves for small green insects.",
            completed: false,
            date: new Date().toISOString()
        })
        tasks.push({
            id: "t2",
            title: "Apply urea",
            description: "Second split dose of nitrogen if crop is 45 days old.",
            completed: false,
            date: new Date().toISOString()
        })
    } else {
        tasks.push({
            id: "t1",
            title: "Field Inspection",
            description: "Walk through the field to check crop health.",
            completed: false,
            date: new Date().toISOString()
        })
    }

    return tasks
}

export function generateAlerts(profile: FarmerProfile): AdvisorAlert[] {
    return [
        {
            id: "a1",
            type: "weather",
            title: "Heavy Rain Alert",
            message: "Avoid irrigation for next 3 days due to expected rainfall.",
            urgency: "high",
            date: new Date().toISOString()
        },
        {
            id: "a2",
            type: "pest",
            title: "Fall Armyworm Risk",
            message: "High risk of pest attack in your district. Monitor maize crops.",
            urgency: "medium",
            date: new Date().toISOString()
        }
    ]
}
