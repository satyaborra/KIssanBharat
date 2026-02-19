"use client"

import { useVoiceRouter } from "@/lib/voice/use-voice-router"
import { useRouter } from "next/navigation"

export function VoiceManager() {
    const router = useRouter()

    // Connect the router to the voice command system
    useVoiceRouter({
        onNavigate: (screen) => {
            // Map screen names to routes
            const routes: Record<string, string> = {
                'home': '/home',
                'market': '/market',
                'schemes': '/schemes',
                'crop-doctor': '/crop-doctor',
                'advisor': '/advisor', // Assuming /advisor is a route, or maybe it's just a state in global layout? Note: User likely wants the chat assistant to open.
            }

            const path = routes[screen] || '/home'
            router.push(path)
        }
    })

    return null // Headless component
}
