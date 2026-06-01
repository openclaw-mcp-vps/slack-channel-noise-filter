import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Slack Channel Noise Filter",
  description: "Hide Slack channels based on keyword patterns. Reduce notification overload for remote teams."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b6ad4dd0-d335-4869-bf1d-d75822005b5e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
