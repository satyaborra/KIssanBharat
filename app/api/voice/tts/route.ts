import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return new Response("No text provided", { status: 400 });
        }

        const response = await hf.textToSpeech({
            model: 'facebook/mms-tts-eng', // Good baseline, fast
            inputs: text,
        });

        return new Response(response, {
            headers: { 'Content-Type': 'audio/flac' },
        });
    } catch (error) {
        console.error("TTS Error:", error);
        return new Response("Text-to-speech failed", { status: 500 });
    }
}
