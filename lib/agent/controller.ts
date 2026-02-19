import { AgentMessage, Tool } from './types';
import { tools } from './tools';
import { memory } from './memory';

const HF_API_URL = "https://api-inference.huggingface.co/models/microsoft/Phi-3-mini-4k-instruct";
const HF_TOKEN = process.env.HUGGINGFACE_API_KEY; // Corrected env var name

const SYSTEM_PROMPT = `
You are 'Kisan Mitra', an expert agricultural AI assistant for Indian farmers.
Your goal is to provide accurate, helpful, and safe farming advice.

TOOLS:
You have access to the following tools:
${tools.map(t => `- ${t.name}: ${t.description} (Params: ${JSON.stringify(t.parameters)})`).join('\n')}

INSTRUCTIONS:
1. If the user asks a question that requires real-time data (like prices or weather), USE A TOOL.
2. To use a tool, your response must be a JSON object ONLY:
   {"tool": "tool_name", "parameters": {...}}
3. If no tool is needed, just answer normally text.
4. If you used a tool, the next message will contain the tool output. Use it to answer the user.
5. Speak in simple, clear English (or the user's language if requested).
6. Always be respectful and supportive.

EXAMPLE CHAIN:
User: "Price of tomato in Madanapalle?"
You: {"tool": "mandi_prices", "parameters": {"crop": "Tomato", "location": "Madanapalle"}}
System: {"price": "2000"}
You: "The current price of Tomato in Madanapalle is ₹2000/quintal."
`;

export async function runAgent(sessionId: string, userMessage: string): Promise<string> {
    // 1. Add User Message to Memory
    await memory.addMessage(sessionId, { role: 'user', content: userMessage });

    // 2. Get History
    const history = await memory.getMessages(sessionId);

    // 3. Construct Prompt (Simplified for MVP)
    // In a real app, strict chat templates are better.
    const messagesForLLM = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history.map(m => ({ role: m.role, content: m.content })) // Filter extra fields
    ];

    // 4. Call LLM (ReAct Loop - limited to 3 turns to prevent loops)
    let turns = 0;
    const maxTurns = 3;

    while (turns < maxTurns) {
        turns++;

        // Call HF API
        const response = await fetch(HF_API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${HF_TOKEN}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: messagesForLLM,
                max_tokens: 500,
                temperature: 0.7,
                stream: false
            })
        });

        if (!response.ok) {
            console.error("Agent LLM Error:", await response.text());
            return "I'm having trouble connecting to the network right now. Please try again.";
        }

        const result = await response.json();
        let content = "";

        // Handle diff response formats from HF (sometimes array, sometimes object)
        if (Array.isArray(result)) {
            content = result[0]?.generated_text || "";
            // If chat template is used, HF sometimes returns full history. We need the last part.
            // For 'messages' API, usually returns 'choices'[0].message.content or similar if using OpenAI compat mode.
            // Standard HF Inference API with 'messages' payload often returns the `generated_text` including the prompt or just the new part depending on model.
            // Let's assume standard OpenAI-like or just raw text.
            // Actually, Mistral-7B-Instruct via 'router.huggingface.co' often behaves like OpenAI if using v1/chat/completions, 
            // but here we are hitting the raw model endpoint.
            // Let's optimize: We'll use the generated text.
            // If the model creates a full chat, we extract the last assistant message.
            if (content.includes("assistant\n")) {
                const parts = content.split("assistant\n");
                content = parts[parts.length - 1].trim();
            }
        } else if (result.choices) {
            content = result.choices[0].message.content;
        } else {
            // Fallback
            content = JSON.stringify(result);
        }

        // Clean content
        content = content.trim();

        // 5. Check for Tool Call
        // We look for JSON structure
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        let toolCall = null;

        if (jsonMatch) {
            try {
                const potentialJson = JSON.parse(jsonMatch[0]);
                if (potentialJson.tool && potentialJson.parameters) {
                    toolCall = potentialJson;
                }
            } catch (e) {
                // Not valid JSON, treat as text
            }
        }

        if (toolCall) {
            // Execute Tool
            const tool = tools.find(t => t.name === toolCall.tool);
            if (tool) {
                const output = await tool.execute(toolCall.parameters);

                // Add Assistant's Tool Call to history
                await memory.addMessage(sessionId, { role: 'assistant', content: JSON.stringify(toolCall) });
                messagesForLLM.push({ role: 'assistant', content: JSON.stringify(toolCall) });

                // Add Tool Result to history
                const toolMessage: AgentMessage = { role: 'tool' as any, content: output, tool_name: tool.name };
                // Note: Standard Roles are user/assistant/system. 'tool' or 'function' is specific.
                // For generic LLM, we'll pretend it's a System message or User message showing data.
                await memory.addMessage(sessionId, { role: 'user', content: `Tool Output: ${output}` });
                messagesForLLM.push({ role: 'user', content: `Tool Output (${tool.name}): ${output}` });

                // Loop continues to let LLM interpret the output
            } else {
                // Tool not found
                await memory.addMessage(sessionId, { role: 'user', content: `Error: Tool ${toolCall.tool} not found.` });
                messagesForLLM.push({ role: 'user', content: `Error: Tool ${toolCall.tool} not found.` });
            }
        } else {
            // Final Answer
            await memory.addMessage(sessionId, { role: 'assistant', content });
            return content;
        }
    }

    return "I'm thinking too much... can you clarify?";
}
