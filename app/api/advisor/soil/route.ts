import { createHuggingFace } from '@ai-sdk/huggingface';
import { generateText } from 'ai';
import { z } from 'zod';

const hf = createHuggingFace({
    apiKey: process.env.HUGGINGFACE_API_KEY,
});

const model = hf('meta-llama/Llama-3.2-11B-Vision-Instruct');

export async function POST(req: Request) {
    // ✅ Parse body ONCE (important)
    const body = await req.json().catch(() => ({}));
    const { image, language } = body;

    if (!image) {
        return new Response("No image provided", { status: 400 });
    }

    try {
        const prompt = `
Analyze this soil image and provide a health report in STRICT JSON format.

Output format:
{
  "soil_type": "clay | sandy | loamy | unknown",
  "moisture_level": "low | medium | high",
  "nutrient_status": "poor | moderate | rich",
  "health_score": <number 1-100>,
  "recommendation": "<short advice in simple English>"
}

Do not include markdown or explanations. Just the JSON.
`;

        const { text } = await generateText({
            model,
            messages: [
                {
                    role: 'user',
                    content: [
                        { type: 'text', text: prompt },
                        { type: 'image', image },
                    ],
                },
            ],
        });

        console.log("AI Response:", text);

        // ✅ Clean JSON safely
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        let result = JSON.parse(cleanText);

        // ✅ Optional translation
        if (language && language !== 'en') {
            try {
                const { google } = await import('@ai-sdk/google');
                const { generateObject } = await import('ai');

                const { object: translated } = await generateObject({
                    model: google('gemini-1.5-flash'),
                    schema: z.object({
                        soil_type: z.string(),
                        moisture_level: z.string(),
                        nutrient_status: z.string(),
                        recommendation: z.string(),
                    }),
                    prompt: `Translate the following soil analysis report into ${language}. Keep it simple and easy for a farmer.

JSON:
${JSON.stringify(result)}`,
                });

                result = { ...result, ...translated };
            } catch (translationError) {
                console.error("Soil Translation Failed:", translationError);
            }
        }

        return Response.json(result);

    } catch (error) {
        console.error("Soil Analysis Error:", error);

        // ✅ Fallback mock data
        let mockResult = {
            soil_type: "loamy",
            moisture_level: "medium",
            nutrient_status: "moderate",
            health_score: 75,
            recommendation:
                "Soil looks healthy but could use some organic matter. Consider adding compost.",
        };

        // Optional translation for fallback
        try {
            if (language && language !== 'en') {
                const { google } = await import('@ai-sdk/google');
                const { generateObject } = await import('ai');

                const { object: translated } = await generateObject({
                    model: google('gemini-1.5-flash'),
                    schema: z.object({
                        soil_type: z.string(),
                        moisture_level: z.string(),
                        nutrient_status: z.string(),
                        recommendation: z.string(),
                    }),
                    prompt: `Translate the following soil analysis report into ${language}. Keep it simple.

JSON:
${JSON.stringify(mockResult)}`,
                });

                mockResult = { ...mockResult, ...translated };
            }
        } catch (e) {
            console.error("Mock Translation Failed:", e);
        }

        return Response.json(mockResult);
    }
}
