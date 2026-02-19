
import { loadEnvConfig } from '@next/env'
import readline from 'readline'

const projectDir = process.cwd()
loadEnvConfig(projectDir)

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const token = process.env.TELEGRAM_BOT_TOKEN

if (!token || token.includes('YOUR_')) {
    console.error("❌ Error: TELEGRAM_BOT_TOKEN not set in .env.local")
    process.exit(1)
}

console.log(`✅ Found Token: ${token.substring(0, 5)}...`)

rl.question('🌐 Enter your public URL (e.g. https://xyz.ngrok-free.app): ', async (url) => {
    if (!url) {
        console.error("❌ URL required")
        process.exit(1)
    }

    // Clean URL
    if (url.endsWith('/')) url = url.slice(0, -1)

    const webhookUrl = `${url}/api/telegram/webhook`
    console.log(`\n🔗 Setting Webhook to: ${webhookUrl}`)

    try {
        const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook?url=${webhookUrl}`)
        const data = await res.json()

        console.log('\nResponse from Telegram:')
        console.log(JSON.stringify(data, null, 2))

        if (data.ok) {
            console.log('\n✅ Webhook set successfully!')
        } else {
            console.log('\n❌ Failed to set webhook.')
        }
    } catch (e) {
        console.error("\n❌ Network Error:", e)
    }

    rl.close();
});
