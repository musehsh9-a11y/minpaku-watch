import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  title: "民泊条例ウォッチ｜民泊・旅館業の条例改正を通知",
  description:
    "自分の物件の地域で民泊ルールが変わったら通知します。自治体ごとの条例改正・意見公募・施行を段階ごとにメールでお知らせします。",
  openGraph: {
    title: "民泊条例ウォッチ｜民泊・旅館業の条例改正を通知",
    description:
      "自分の物件の地域で民泊ルールが変わったら通知します。自治体ごとの条例改正・意見公募・施行を段階ごとにメールでお知らせします。",
    type: "website",
    locale: "ja_JP",
  },
  twitter: { card: "summary" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className="font-sans antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
