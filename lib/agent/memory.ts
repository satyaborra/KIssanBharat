import { AgentMessage } from './types';

// Simple in-memory store for MVP. 
// In production, this would use Redis/Postgres/Firestore.
const memoryStore: Record<string, AgentMessage[]> = {};

export const memory = {
    getMessages: async (sessionId: string): Promise<AgentMessage[]> => {
        return memoryStore[sessionId] || [];
    },

    addMessage: async (sessionId: string, message: AgentMessage) => {
        if (!memoryStore[sessionId]) {
            memoryStore[sessionId] = [];
        }
        memoryStore[sessionId].push(message);
    },

    clear: async (sessionId: string) => {
        delete memoryStore[sessionId];
    }
};
