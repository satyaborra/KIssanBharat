
import { NextRequest, NextResponse } from "next/server"
import { WhatsAppService, WhatsAppMessage } from "@/lib/whatsapp/service"
import { MessagingRouter } from "@/lib/messaging/router"

const whatsAppService = new WhatsAppService()
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "kisan_verification_token"

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams
    const mode = searchParams.get("hub.mode")
    const token = searchParams.get("hub.verify_token")
    const challenge = searchParams.get("hub.challenge")

    if (mode && token) {
        if (mode === "subscribe" && token === VERIFY_TOKEN) {
            console.log("WEBHOOK_VERIFIED")
            return new NextResponse(challenge, { status: 200 })
        } else {
            return new NextResponse("Forbidden", { status: 403 })
        }
    }
    return new NextResponse("Bad Request", { status: 400 })
}

export async function POST(req: NextRequest) {
    try {
        const body: WhatsAppMessage = await req.json()

        console.log("WhatsApp Body:", JSON.stringify(body, null, 2))

        if (body.object) {
            if (
                body.entry &&
                body.entry[0].changes &&
                body.entry[0].changes[0] &&
                body.entry[0].changes[0].value.messages &&
                body.entry[0].changes[0].value.messages[0]
            ) {
                const message = body.entry[0].changes[0].value.messages[0]
                const from = message.from
                const messageType = message.type
                const userId = from // Use phone number as user ID

                if (messageType === "text" && message.text) {
                    const response = await MessagingRouter.processMessage(message.text.body, userId)
                    await whatsAppService.sendMessage(from, response.text)
                } else if (messageType === "image") {
                    // Simulate image processing
                    const response = await MessagingRouter.processMessage("analyze this image", userId, "simulated_url")
                    await whatsAppService.sendMessage(from, response.text)
                }

            }
            return NextResponse.json({ status: "success" })
        } else {
            return new NextResponse("Not Found", { status: 404 })
        }

    } catch (error) {
        console.error("WhatsApp Webhook Error:", error)
        return NextResponse.json({ status: "error" }, { status: 500 })
    }
}
