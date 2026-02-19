
export interface TelegramUpdate {
    update_id: number
    message?: {
        message_id: number
        from: {
            id: number
            first_name: string
            username?: string
        }
        chat: {
            id: number
            type: string
        }
        date: number
        text?: string
        voice?: {
            file_id: string
        }
        photo?: Array<{
            file_id: string
        }>
    }
}

export class TelegramService {
    private token: string

    constructor(token?: string) {
        this.token = token || process.env.TELEGRAM_BOT_TOKEN || ""
    }

    async sendMessage(chatId: number, text: string): Promise<void> {
        if (!this.token) {
            console.warn("Telegram Token not set")
            return
        }

        try {
            await fetch(`https://api.telegram.org/bot${this.token}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text,
                    parse_mode: "Markdown"
                })
            })
        } catch (error) {
            console.error("Telegram Send Error:", error)
        }
    }

    async getFileUrl(fileId: string): Promise<string | null> {
        if (!this.token) return null

        try {
            const res = await fetch(`https://api.telegram.org/bot${this.token}/getFile?file_id=${fileId}`)
            const data = await res.json()
            if (data.ok && data.result.file_path) {
                return `https://api.telegram.org/file/bot${this.token}/${data.result.file_path}`
            }
        } catch (e) {
            console.error("Get File Error", e)
        }
        return null
    }
}
