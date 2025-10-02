import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'sonner'
import Image from "next/image";
import ConditionalFooter from '@/components/ui/conditional-footer'

export const metadata: Metadata = {
  title: 'Pizza Hub',
  description: 'Order Online for Pickup Or Delivery! Fresh Pizza, Appetizers, and More',
  generator: 'v0.dev',
  openGraph: {
    title: 'Pizza Hub',
    description: 'Order Online for Pickup Or Delivery! Fresh Pizza, Appetizers, and More',
    type: 'website',
    locale: 'en_US',
    siteName: 'Pizza Hub',
    images: [
      {
        url: '/images/logo/OnePizza.webp',
        width: 1200,
        height: 630,
        alt: 'Pizza Hub Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pizza Hub',
    description: 'Order Online for Pickup Or Delivery! Fresh Pizza, Appetizers, and More',
    images: ['/images/logo/OnePizza.webp'],
  },
  other: {
    'og:image:width': '1200',
    'og:image:height': '630',
  },
}



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Pizza Hub</title>
        <link rel="icon" href="/images/logo/OnePizza.webp" />
        {/* Add meta tags for mobile and theme color */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#6366f1" />
        {/* Speech recognition handled via Web Speech API; no external script needed */}
      </head>
      <body className="bg-background min-h-screen flex flex-col">
        <main className="flex-1">{children}</main>
        <ConditionalFooter />
        <Toaster />
      </body>
    </html>
  );
}
