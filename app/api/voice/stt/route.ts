import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const audio = formData.get('file') as Blob;

        if (!audio) {
            return new Response("No audio file provided", { status: 400 });
        }

        const response = await hf.automaticSpeechRecognition({
            model: 'openai/whisper-large-v3',
            data: await audio.arrayBuffer(),
        });

        return Response.json({ text: response.text });
    } catch (error) {
        console.error("STT Error:", error);
        return new Response("Speech recognition failed", { status: 500 });
    }
}
