
import { NextResponse } from 'next/server';

const HF_API_KEY = process.env.HUGGINGFACE_API_KEY;
// Using a zero-shot classification model or a dedicated toxicity model
const HF_MODERATION_MODEL = "https://api-inference.huggingface.co/models/facebook/bart-large-mnli";
// Or distinct/distilbert-base-uncased-finetuned-sst-2-english for sentiment, 
// but for safety we want to check for "harmful", "toxic", "unsafe pesticdes" etc.
// Simpler approach: Keywords + Basic LLM check via the existing Agent model or just simple heuristics for this prototype.

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) return NextResponse.json({ safe: true });

        // Simple Keyword Filter (Fallback/Fast)
        const hazardousKeywords = ['drink pesticide', 'kill', 'suicide', 'poison', 'mix with bare hands', 'taste it'];
        const isHazardous = hazardousKeywords.some(keyword => text.toLowerCase().includes(keyword));

        if (isHazardous) {
            return NextResponse.json({
                safe: false,
                reason: "Content flagged as potentially harmful safety advice."
            });
        }

        // Optional: Advanced check using HF API
        // For now, we will assume safe if keywords pass, to keep it fast and free.

        return NextResponse.json({ safe: true });

    } catch (error) {
        console.error("Moderation error:", error);
        // Fail open (allow) or closed (block)? Fail open for prototype usability.
        return NextResponse.json({ safe: true });
    }
}
