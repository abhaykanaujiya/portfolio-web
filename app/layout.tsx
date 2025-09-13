import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Abhay Kumar Kanaujiya - Frontend Developer',
  description: 'Passionate frontend developer with 3 years of experience in React, Next.js, and modern web technologies. Building scalable applications and exceptional user experiences.',
  keywords: 'frontend developer, react developer, next.js, javascript, typescript, web development, portfolio',
  authors: [{ name: 'Abhay Kumar Kanaujiya' }],
  creator: 'Abhay Kumar Kanaujiya',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://abhaykanaujiya.dev',
    title: 'Abhay Kumar Kanaujiya - Frontend Developer',
    description: 'Passionate frontend developer specializing in React, Next.js, and modern web technologies.',
    siteName: 'Abhay Kumar Kanaujiya Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhay Kumar Kanaujiya - Frontend Developer',
    description: 'Passionate frontend developer specializing in React, Next.js, and modern web technologies.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background text-foreground">
            {children}
          </div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgb(var(--background))',
                color: 'rgb(var(--foreground))',
                border: '1px solid rgb(var(--border))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}