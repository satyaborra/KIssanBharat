import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { lat, lon } = await req.json();

        if (!process.env.OPENWEATHER_API_KEY) {
            console.error("OPENWEATHER_API_KEY is missing");
            return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
        }

        // Default to New Delhi if no coords provided
        const latitude = lat || 28.6139;
        const longitude = lon || 77.2090;

        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;

        const res = await fetch(url);

        if (!res.ok) {
            throw new Error(`OpenWeather API failed: ${res.statusText}`);
        }

        const data = await res.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error("Weather API Error:", error);
        return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
    }
}
