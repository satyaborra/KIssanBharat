import { NextResponse } from 'next/server';
import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';

const HF_API_URL = process.env.HUGGINGFACE_MODEL_URL || "https://api-inference.huggingface.co/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification";
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;

// Mock Database of Treatments (In real app, fetch from CMS/DB)
const DISEASE_INFO: Record<string, any> = {
    "Tomato_Early_blight": {
        severity: "medium",
        treatment: "Remove infected leaves. Spray with copper-based fungicides.",
        organic: "Use Neem oil spray every 7 days.",
        prevention: "Rotate crops and keep leaves dry."
    },
    "Tomato_Late_blight": {
        severity: "high",
        treatment: "Apply fungicide immediately. Destroy infected plants.",
        organic: "Copper spray can help prevent spread.",
        prevention: "Plant resistant varieties."
    },
    "Tomato_healthy": {
        severity: "low",
        treatment: "Keep up the good work!",
        organic: "Maintain regular watering.",
        prevention: "Monitor for pests."
    },
    "Potato_Early_blight": {
        severity: "medium",
        treatment: "Fungicides like Chlorothalonil.",
        organic: "Avoid overhead irrigation.",
        prevention: "Use certified disease-free seeds."
    },
    "Potato_Late_blight": {
        severity: "high",
        treatment: "Serious! Spray Mancozeb.",
        organic: "Remove all infected foliage.",
        prevention: "Destroy cull piles."
    },
    "Corn_(maize)_Common_rust_": {
        severity: "medium",
        treatment: "Fungicides if severe.",
        organic: "Plant resistant hybrids.",
        prevention: "Rotate with non-host crops."
    }
};

export async function POST(req: Request) {
    try {
        const { image, language } = await req.json();

        if (!HF_API_KEY) {
            console.error("Missing HUGGINGFACE_API_KEY");
            return NextResponse.json({ error: "Server configuration error: Missing API Key" }, { status: 500 });
        }

        // Convert base64 to buffer for HF Inference API
        const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
        const buffer = Buffer.from(base64Data, 'base64');

        const response = await fetch(HF_API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${HF_API_KEY}`,
                "Content-Type": "application/octet-stream"
            },
            body: buffer,
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("HF API Error:", response.status, errorText);
            throw new Error(`HF API Error: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();
        const topPrediction = Array.isArray(result) ? result[0] : result;

        if (!topPrediction || !topPrediction.label) {
            console.error("Unexpected HF Response:", result);
            throw new Error("Invalid response from AI model");
        }

        const label = topPrediction.label;
        const score = topPrediction.score || 0;

        // Map to supported disease info or fallback
        const info = DISEASE_INFO[label] || {
            severity: "low",
            treatment: "Consult a local expert for accurate diagnosis.",
            organic: "Keep plant healthy with proper nutrition.",
            prevention: "Monitor daily for changes."
        };

        // Clean up label for display
        const readableDisease = label.replace(/_/g, " ").replace(/\(.*\)/g, "").trim();
        const cropName = label.split("_")[0] || "Plant";

        let finalResult = {
            crop: cropName,
            disease: readableDisease,
            confidence: Math.round(score * 100),
            severity: info.severity,
            treatment: info.treatment,
            organic_option: info.organic,
            prevention: info.prevention
        };

        // Translate if language is not English
        console.log(`[CropDoctor] Processing request for language: ${language}`);

        if (language && language !== 'en') {
            console.log(`[CropDoctor] Attempting translation to ${language}`);
            try {
                const { object: translated } = await generateObject({
                    model: google('gemini-1.5-flash'),
                    schema: z.object({
                        crop: z.string(),
                        disease: z.string(),
                        treatment: z.string(),
                        organic_option: z.string(),
                        prevention: z.string(),
                    }),
                    prompt: `Translate the following agricultural advice into ${language}. Keep it simple and easy for a farmer to understand.\n\nJSON: ${JSON.stringify(finalResult)}`
                });

                console.log("[CropDoctor] Translation successful:", translated);
                finalResult = { ...finalResult, ...translated };
            } catch (translationError) {
                console.error("[CropDoctor] Translation Failed:", translationError);
                // Fallback to English but maybe log the error
            }
        } else {
            console.log("[CropDoctor] Skipping translation (en or undefined)");
        }

        return NextResponse.json(finalResult);

    } catch (error: any) {
        console.error("Crop Doctor API Error:", error);
        return NextResponse.json({ error: error.message || "Failed to analyze image" }, { status: 500 });
    }
}
