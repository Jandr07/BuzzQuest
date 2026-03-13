import type { Metadata } from "next"
import "./global.css"

export const metadata: Metadata = {
  title: "BuzzQuest",
  description: "Build your social skills, one challenge at a time",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}