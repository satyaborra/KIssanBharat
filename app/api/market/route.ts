import { MarketResponse, MarketPrice } from "@/lib/market/types";

// Mock Data Generator
const MARKETS = [
    { name: "Azadpur Mandi", state: "Delhi" },
    { name: "Vashi Mandi", state: "Maharashtra" },
    { name: "Koyambedu", state: "Tamil Nadu" },
    { name: "Kolar Mandi", state: "Karnataka" },
    { name: "Nashik Mandi", state: "Maharashtra" },
    { name: "Bowenpally", state: "Telangana" },
];

function generatePrices(crop: string): MarketPrice[] {
    return MARKETS.map((m, i) => {
        const basePrice = Math.floor(Math.random() * 2000) + 1000; // 1000-3000 base
        const variance = Math.floor(Math.random() * 500);

        return {
            market: m.name,
            state: m.state,
            min_price: basePrice - variance,
            max_price: basePrice + variance,
            avg_price: basePrice,
            idx: i,
            updated: "Today",
            distance: Math.floor(Math.random() * 100) + 5 // 5-105km
        };
    });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { crop, location } = body;

        // Simulate Network Delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (!crop) {
            return Response.json({ crop: "Unknown", markets: [] });
        }

        const data: MarketResponse = {
            crop: crop,
            markets: generatePrices(crop)
        };

        return Response.json(data);

    } catch (error) {
        console.error("Market API Error:", error);
        return new Response("Failed to fetch market data", { status: 500 });
    }
}
