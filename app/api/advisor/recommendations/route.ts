
import { type NextRequest, NextResponse } from 'next/server'
import { generateAlerts, generateDailyTasks } from '@/lib/advisor/recommendations'
import { FarmerProfile } from '@/lib/advisor/types'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const profile = body.profile as FarmerProfile

        // In a real app, we would fetch from DB or run complex logic here
        // For now, we use our mock generator functions
        const alerts = generateAlerts(profile)
        const tasks = generateDailyTasks(profile)

        return NextResponse.json({ alerts, tasks })
    } catch (e) {
        console.error("Error generating recommendations", e)
        return NextResponse.json({ alerts: [], tasks: [] }, { status: 500 })
    }
}
