import { tools, getMandiPricesLogic, getWeatherForecastLogic, identifyPlantDiseaseLogic } from "@/lib/agent/tools"

export type MessageIntent =
    | "disease"
    | "market"
    | "weather"
    | "irrigation"
    | "scheme"
    | "general"
    | "greeting"
    | "help"

export interface RouterResponse {
    text: string
    audioUrl?: string
    image?: string
    intent: MessageIntent
}

export class MessagingRouter {

    static detectIntent(text: string): MessageIntent {
        const lower = text.toLowerCase()
        if (lower.includes("price") || lower.includes("rate") || lower.includes("mandi") || lower.includes("market")) return "market"
        if (lower.includes("weather") || lower.includes("rain") || lower.includes("forecast") || lower.includes("temperature")) return "weather"
        if (lower.includes("disease") || lower.includes("pest") || lower.includes("leaf") || lower.includes("fungus") || lower.includes("spot")) return "disease"
        if (lower.includes("water") || lower.includes("irrigate") || lower.includes("irrigation")) return "irrigation"
        if (lower.includes("scheme") || lower.includes("subsidy") || lower.includes("loan") || lower.includes("govt")) return "scheme"
        if (lower.match(/^(hi|hello|namaste|greetings)/)) return "greeting"
        if (lower.includes("help") || lower.includes("option") || lower.includes("menu")) return "help"
        return "general"
    }

    static async processMessage(text: string, userId: string, imageUrl?: string): Promise<RouterResponse> {
        const intent = this.detectIntent(text)

        try {
            switch (intent) {
                case "market":
                    // Extract crop (naive extraction)
                    const cropMatch = text.match(/(wheat|rice|cotton|sugar|maize|onion|tomato)/i)
                    const crop = cropMatch ? cropMatch[0] : "general"
                    const prices = await getMandiPricesLogic({ crop, location: "Local" })
                    return {
                        text: `🛒 *Market Prices for ${prices.crop}*\n\n💰 Price: ${prices.price}\ntrend: ${prices.change}\n\n💡 Advice: ${prices.advice}`,
                        intent
                    }

                case "weather":
                    const weather = await getWeatherForecastLogic({ location: "Local", days: 3 })
                    return {
                        text: `☁️ *Weather Update*\n\n${weather.forecast}\n\n💧 Irrigation: ${weather.irrigation_advice}`,
                        intent
                    }

                case "disease":
                    if (imageUrl) {
                        // In a real app, we'd process the image URL
                        const analysis = await identifyPlantDiseaseLogic({ symptoms: "Visible spotting based on image" })
                        return {
                            text: `🩺 *Crop Doctor Analysis*\n\n🚨 Diagnosis: ${analysis.possible_disease}\n\n💊 Remedy: ${analysis.remedy}\n\n⚠️ ${analysis.advice}`,
                            intent
                        }
                    } else if (text.length > 20) {
                        const analysis = await identifyPlantDiseaseLogic({ symptoms: text })
                        return {
                            text: `🩺 *Crop Doctor Analysis*\n\n🚨 Diagnosis: ${analysis.possible_disease}\n\n💊 Remedy: ${analysis.remedy}\n\n⚠️ ${analysis.advice}`,
                            intent
                        }
                    } else {
                        return {
                            text: "Please send a photo of the affected plant or describe the symptoms in detail.",
                            intent
                        }
                    }

                case "irrigation":
                    // Mock calculation
                    return {
                        text: "💧 *Irrigation Advice*\n\nBased on recent weather, you should irrigate 2000L per acre tomorrow morning.",
                        intent
                    }

                case "scheme":
                    return {
                        text: "🏛️ *Government Schemes*\n\n• PM-KISAN: ₹6000/year support\n• KCC: Low interest loans\n\nVisit your local CSC for details.",
                        intent
                    }

                case "greeting":
                    return {
                        text: "Namaste! 🙏 I am your Kisan Assistant.\n\nI can help you with:\n• Market Prices 💰\n• Weather ☁️\n• Crop Diagnostics 🩺\n• Farming Advice 🌾\n\nHow can I help you today?",
                        intent
                    }

                case "help":
                    return {
                        text: "Here is what I can do:\n\n1. Type 'Price of Onion' to get rates.\n2. Send a photo of a sick plant.\n3. Type 'Weather' for forecast.\n4. Ask 'How much water for Rice?'",
                        intent
                    }

                case "general":
                default:
                    return {
                        text: "I understand you are asking about farming. Could you be more specific? You can ask about *Weather*, *Prices*, or *Crop Diseases*.",
                        intent
                    }
            }
        } catch (error) {
            console.error("Router Error:", error)
            return {
                text: "⚠️ I am having trouble connecting to the agricultural database. Please try again later.",
                intent: "general"
            }
        }
    }
}
