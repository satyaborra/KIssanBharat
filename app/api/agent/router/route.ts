import { createHuggingFace } from '@ai-sdk/huggingface';
import { generateText } from 'ai';

const hf = createHuggingFace({
    apiKey: process.env.HUGGINGFACE_API_KEY,
});

const model = hf('microsoft/Phi-3-mini-4k-instruct');

const SYSTEM_PROMPT = `
Build a global voice assistant router for the entire farming app.

Goal:
The assistant must listen to farmer speech, understand intent, and redirect to the correct module instantly.

This assistant is NOT a chatbot.
It is a navigation and action router.

It must always return structured JSON commands.

Core Modules:

- crop_doctor
- soil_health
- irrigation_planner
- growth_tracker
- market_prices
- government_schemes
- ai_advisor
- marketplace
- weather
- home

Routing Rules:

If farmer mentions:

disease / leaf problem / plant sick / pest
→ crop_doctor

soil / land quality / soil test
→ soil_health

water / irrigation / dry field
→ irrigation_planner

growth / crop progress / stage
→ growth_tracker

price / mandi / selling crops
→ market_prices

scheme / subsidy / insurance
→ government_schemes

buy / fertilizer / seeds / tools
→ marketplace

weather / rain / temperature
→ weather

hello / general question
→ ai_advisor

go back / home
→ home

Output format (STRICT):

{
  "action": "module_name",
  "speech_reply": "short farmer-friendly response"
}

Example:

User: “Check disease in my tomato”

Return:
{
  "action": "crop_doctor",
  "speech_reply": "Opening crop doctor. Please upload an image."
}

Rules:

- Always choose closest module
- Never invent new modules
- Never return plain text
- Always return JSON
- Keep speech short and clear
- Use farmer-friendly language
- No technical jargon

Voice Behavior:

- Confirm action aloud
- Guide next step
- Be calm and respectful

Goal:
A reliable voice controller that navigates the entire app.
`;

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return new Response("No text provided", { status: 400 });
        }

        const { text: responseText } = await generateText({
            model,
            system: SYSTEM_PROMPT,
            prompt: `User input: "${text}"`,
        });

        // Clean response to ensure valid JSON (remove markdown code blocks if any)
        const storedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();

        // Parse to validate JSON
        let result = { action: "ai_advisor", speech_reply: "I'm not sure, let me ask the expert." };

        try {
            // Find the first JSON object in the string
            const jsonMatch = storedText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const json = JSON.parse(jsonMatch[0]);
                if (json.action && json.speech_reply) {
                    result = json;
                }
            } else {
                console.warn("No JSON found in router response:", storedText);
            }
        } catch (e) {
            console.error("Failed to parse router response:", storedText);
        }

        return Response.json(result);
    } catch (error) {
        console.error("Router Error:", error);
        return Response.json({
            action: "ai_advisor",
            speech_reply: "Sorry, I am having trouble connecting. Opening the advisor."
        });
    }
}
