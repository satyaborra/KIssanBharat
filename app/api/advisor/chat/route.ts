
import { createHuggingFace } from '@ai-sdk/huggingface';
import { streamText } from 'ai';
import { tools } from '@/lib/agent/tools';
import { FarmerProfile } from '@/lib/advisor/types';

const hf = createHuggingFace({
    apiKey: process.env.HUGGINGFACE_API_KEY,
});

export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages, profile } = await req.json();

    const fp = profile as FarmerProfile | undefined;

    // Emergency detection
    const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || "";
    const emergencyKeywords = ["dying", "yellow", "attack", "pest", "emergency", "help", "dead", "wilt"];
    const isEmergency = emergencyKeywords.some(k => lastMessage.includes(k));

    const contextPrompt = fp ? `
    Farmer Context:
    - Name: ${fp.name}
    - Location: ${fp.location}
    - Crop: ${fp.primaryCrop}
    - Soil: ${fp.soilType}
    - Farm Size: ${fp.farmSize}
    - Irrigation: ${fp.irrigation}
    ` : "No specific farmer profile provided.";

    const systemPrompt = `You are 'Kisan Expert', a specialized AI Crop Advisor. 
    ${contextPrompt}
    
    ${isEmergency ? `*** EMERGENCY MODE ACTIVATED ***
    The farmer is reporting a potential crisis. 
    - Prioritize immediate, actionable diagnostic steps.
    - Ask for symptoms or photos if unclear.
    - Suggest organic/safe remedies first.
    - Warn about safety if chemicals are mentioned.
    - Keep responses short and urgent.` : `
    Your goal is to help the farmer optimize their yield and plan ahead.
    - Use the provided context to give specific advice (e.g., if growing Wheat, talk about Wheat).
    - If you need real-time data (weather, prices), use the available tools.
    - Explain 'why' behind your advice.
    - Be friendly and encouraging.`}
    `;

    const result = streamText({
        model: hf('microsoft/Phi-3-mini-4k-instruct'),
        messages,
        tools: tools,
        maxSteps: 5,
        system: systemPrompt,
    });

    return result.toDataStreamResponse();
}
