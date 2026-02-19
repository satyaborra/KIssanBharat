export type SoilType = 'clay' | 'sandy' | 'loamy';
export type Urgency = 'low' | 'medium' | 'high';

export interface IrrigationInput {
    crop: string;
    soil: SoilType;
    farmSize: number; // in acres
    lastIrrigated: Date;
    moistureLevel: number; // 0-100 (manual input)
    temperature?: number; // from weather API
}

export interface IrrigationResult {
    irrigation_needed: boolean;
    recommended_water: string; // e.g. "15,000 Liters"
    urgency: Urgency;
    next_irrigation_day: string; // formatted date
    advice: string;
}

const CROP_WATER_FACTOR: Record<string, number> = {
    'wheat': 1.0,
    'rice': 1.5,
    'cotton': 0.8,
    'sugarcane': 1.8,
    'vegetables': 1.2,
    'default': 1.0
};

const SOIL_RETENTION_FACTOR: Record<SoilType, number> = {
    'clay': 1.5,   // Holds water well
    'loamy': 1.0,  // Balanced
    'sandy': 0.6   // Drains fast
};

export function calculateIrrigation(input: IrrigationInput): IrrigationResult {
    const { crop, soil, farmSize, lastIrrigated, moistureLevel, temperature = 30 } = input;

    // 1. Calculate Days Since Last Irrigation
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastIrrigated.getTime());
    const daysSince = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // 2. Determine Base Water Need (mm/day) based on Temp
    // Simplistic Evapotranspiration approximation
    let dailyWaterLoss = 4; // base mm/day
    if (temperature > 35) dailyWaterLoss += 2;
    if (temperature < 20) dailyWaterLoss -= 1;

    // 3. Adjust for Crop and Soil
    const cropFactor = CROP_WATER_FACTOR[crop.toLowerCase()] || CROP_WATER_FACTOR['default'];
    const soilFactor = SOIL_RETENTION_FACTOR[soil];

    // Effective days until water runs out = (SoilWaterHold * SoilFactor) / (Loss * CropFactor)
    // But let's keep it simple: Determine threshold based on soil/crop.

    let irrigationThresholdDays = 7; // default
    if (soil === 'sandy') irrigationThresholdDays -= 2;
    if (soil === 'clay') irrigationThresholdDays += 2;
    if (cropFactor > 1.2) irrigationThresholdDays -= 2; // Thirsty crops

    // Moisture level override (if user says it's dry (0-30), it's dry)
    let isDry = moistureLevel < 30;

    // 4. Calculate Urgency and Need
    let needed = false;
    let urgency: Urgency = 'low';

    if (isDry || daysSince >= irrigationThresholdDays) {
        needed = true;
        if (daysSince > irrigationThresholdDays + 2 || moistureLevel < 15) {
            urgency = 'high';
        } else {
            urgency = 'medium';
        }
    }

    // 5. Calculate Volume (Liters)
    // 1 acre-inch = 27,154 gallons approx 102,790 liters
    // Rough need: 10mm to 30mm depending on deficit
    const deficitMm = needed ? (urgency === 'high' ? 30 : 20) : 0;
    // 1mm on 1 acre ~= 4046 liters
    const totalLiters = Math.round(deficitMm * 4046 * farmSize);

    // 6. Advice Generation
    let advice = "";
    if (needed) {
        if (urgency === 'high') {
            advice = `Your soil is very dry. Irrigate ${crop} immediately to prevent stress.`;
        } else {
            advice = `Soil moisture is low. Plan to water your ${farmSize} acre ${crop} field soon.`;
        }
    } else {
        advice = `Soil moisture is good. No irrigation needed for ${crop} right now.`;
    }

    // Next Irrigation Date
    const nextDate = new Date();
    if (!needed) {
        nextDate.setDate(today.getDate() + (irrigationThresholdDays - daysSince));
    } else {
        nextDate.setDate(today.getDate()); // Today
    }

    return {
        irrigation_needed: needed,
        recommended_water: totalLiters > 0 ? `${(totalLiters / 1000).toFixed(1)}k Liters` : "0 Liters",
        urgency,
        next_irrigation_day: nextDate.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric' }),
        advice
    };
}
