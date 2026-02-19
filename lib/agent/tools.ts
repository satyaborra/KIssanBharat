import { z } from 'zod';
import { tool } from 'ai';

export const getMandiPricesLogic = async ({ crop, location }: { crop: string, location?: string }) => {
    // Mock API call
    console.log(`Fetching prices for ${crop} in ${location || 'India'}...`);
    return {
        crop,
        location: location || "National Average",
        price: "₹2,500/quintal",
        change: "+5% from yesterday",
        advice: "Good time to sell."
    };
};

export const getWeatherForecastLogic = async ({ location, days }: { location: string, days?: number }) => {
    return {
        location,
        forecast: "Light rain expected tomorrow. High of 32°C.",
        irrigation_advice: "Skip irrigation for next 2 days due to rain."
    };
};

export const identifyPlantDiseaseLogic = async ({ symptoms }: { symptoms: string }) => {
    return {
        possible_disease: "Likely Leaf Spot or Blight based on description.",
        advice: "Please upload a photo in the Crop Doctor section for accurate diagnosis.",
        remedy: "For fungal issues, ensure good airflow and consider copper fungicides."
    };
};

export const tools = {
    getMandiPrices: tool({
        description: 'Get current market prices for a specific crop in a state/district.',
        parameters: z.object({
            crop: z.string().describe('Name of the crop (e.g., Tomato, Rice)'),
            location: z.string().optional().describe('State or District (e.g., Telangana, Guntur)'),
        }),
        execute: getMandiPricesLogic,
    }),
    getWeatherForecast: tool({
        description: 'Get weather forecast for farming planning.',
        parameters: z.object({
            location: z.string().describe('City or Village name'),
            days: z.number().min(1).max(7).optional().describe('Number of days (1-7)'),
        }),
        execute: getWeatherForecastLogic,
    }),
    identifyPlantDisease: tool({
        description: 'Analyze plant symptoms to identify diseases.',
        parameters: z.object({
            symptoms: z.string().describe('Description of the visual symptoms'),
        }),
        execute: identifyPlantDiseaseLogic,
    }),
};
