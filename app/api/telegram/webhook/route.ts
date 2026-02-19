
import { NextRequest, NextResponse } from "next/server"
import { TelegramService, TelegramUpdate } from "@/lib/telegram/service"
import { MessagingRouter } from "@/lib/messaging/router"

// Initialize service (token from env)
const telegramService = new TelegramService()

export async function POST(req: NextRequest) {
    try {
        const update: TelegramUpdate = await req.json()

        // Basic logging
        console.log("Telegram Update:", JSON.stringify(update, null, 2))

        if (update.message) {
            const chatId = update.message.chat.id
            const text = update.message.text
            const userId = update.message.from.id.toString()

            // Handle Photos
            if (update.message.photo && update.message.photo.length > 0) {
                const photo = update.message.photo[update.message.photo.length - 1] // Get largest
                // In real app: const fileUrl = await telegramService.getFileUrl(photo.file_id)
                // For now, simulate image analysis
                const response = await MessagingRouter.processMessage("analyze this image", userId, "simulated_url")
                await telegramService.sendMessage(chatId, response.text)
                return NextResponse.json({ ok: true })
            }

            // Handle Text
            if (text) {
                // Ignore commands for routing (optional, but good for cleanliness)
                const cleanText = text.startsWith("/") ? text.substring(1) : text

                const response = await MessagingRouter.processMessage(cleanText, userId)
                await telegramService.sendMessage(chatId, response.text)
            }
        }

        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("Telegram Webhook Error:", error)
        // Return 200 even on error to prevent Telegram from retrying endlessly
        return NextResponse.json({ ok: true })
    }
}
