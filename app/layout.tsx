import type { Metadata, Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/lib/i18n/language-context'
<<<<<<< HEAD
import { VoiceProvider } from '@/lib/voice/voice-context'
import { VoiceManager } from '@/components/voice-manager'
import { Toaster } from "@/components/ui/toaster"
import { CartProvider } from '@/lib/marketplace/cart-context'
import { ProfileProvider } from '@/lib/profile/context'
// import { ChatAssistant } from '@/components/kisan/chat-assistant'
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
import './globals.css'

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: 'Project Kisan - Your Farming Companion',
  description: 'Voice-first AI assistant for Indian farmers. Get crop advice, market prices, government schemes, and more.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#3a7d44',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${nunito.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
<<<<<<< HEAD
            <VoiceProvider>
              <ProfileProvider>
                <CartProvider>
                  {children}
                  <VoiceManager />
                </CartProvider>
              </ProfileProvider>
            </VoiceProvider>
          </LanguageProvider>
        </ThemeProvider>
        <Toaster />
=======
            {children}
          </LanguageProvider>
        </ThemeProvider>
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
        <Analytics />
      </body>
    </html>
  )
}
