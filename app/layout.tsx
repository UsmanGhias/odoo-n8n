import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Odoo-N8N Integration Proposal | Academic Certificate Automation',
  description: 'Complete proposal for Odoo-N8N integration to automate academic certificate issuance system. Professional, cost-effective solution with detailed timeline and implementation plan.',
  keywords: 'Odoo, N8N, integration, automation, academic certificates, workflow, proposal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 