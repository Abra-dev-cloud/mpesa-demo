import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Fraunces, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'M-Pesa STK Push Demo — Daraja API Integration',
  description: 'A production-ready M-Pesa STK Push integration using Safaricom Daraja API. Built with Next.js, TypeScript, and deployed on Vercel.',
  keywords: ['mpesa', 'daraja api', 'stk push', 'safaricom', 'kenya payments', 'next.js'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable} ${jetbrains.variable}`}>
      <body className="bg-mpesa-slate-light text-mpesa-dark antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
