import { Message } from 'ai';

export interface AgentState {
    messages: Message[];
    status: 'idle' | 'thinking' | 'acting' | 'responding' | 'error';
}
