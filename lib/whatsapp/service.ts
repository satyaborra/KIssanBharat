
export interface WhatsAppMessage {
    object: string
    entry: Array<{
        id: string
        changes: Array<{
            value: {
                messaging_product: string
                metadata: {
                    display_phone_number: string
                    phone_number_id: string
                }
                contacts: Array<{
                    profile: {
                        name: string
                    }
                    wa_id: string
                }>
                messages: Array<{
                    from: string
                    id: string
                    timestamp: string
                    text?: {
                        body: string
                    }
                    type: string
                    image?: {
                        id: string
                        mime_type: string
                        sha256: string
                    }
                }>
            }
            field: string
        }>
    }>
}

export class WhatsAppService {
    private token: string
    private phoneId: string

    constructor() {
        this.token = process.env.WHATSAPP_ACCESS_TOKEN || ""
        this.phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID || ""
    }

    async sendMessage(to: string, text: string): Promise<void> {
        if (!this.token || !this.phoneId) {
            console.warn("WhatsApp Token or Phone ID not set")
            return
        }

        try {
            const res = await fetch(`https://graph.facebook.com/v17.0/${this.phoneId}/messages`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${this.token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messaging_product: "whatsapp",
                    recipient_type: "individual",
                    to: to,
                    type: "text",
                    text: { preview_url: false, body: text }
                })
            })

            if (!res.ok) {
                const error = await res.json()
                console.error("WhatsApp Send Error:", JSON.stringify(error, null, 2))
            }
        } catch (error) {
            console.error("WhatsApp Network Error:", error)
        }
    }

    async sendInteractiveMessage(to: string, bodyText: string, buttons: Array<{ id: string, title: string }>): Promise<void> {
        if (!this.token || !this.phoneId) return

        try {
            await fetch(`https://graph.facebook.com/v17.0/${this.phoneId}/messages`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${this.token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    messaging_product: "whatsapp",
                    recipient_type: "individual",
                    to: to,
                    type: "interactive",
                    interactive: {
                        type: "button",
                        body: { text: bodyText },
                        action: {
                            buttons: buttons.map(btn => ({
                                type: "reply",
                                reply: {
                                    id: btn.id,
                                    title: btn.title
                                }
                            }))
                        }
                    }
                })
            })
        } catch (e) {
            console.error("Interactive Message Error", e)
        }
    }
}
