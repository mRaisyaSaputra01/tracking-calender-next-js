import './globals.css'

import { ThemeProvider } from "@/component/Layout"
import { SpeedInsights } from "@vercel/speed-insights/next"

export default async function DashboardLayout({ children }) {

  return (
    <html lang="en">
      <body>
        <ThemeProvider>
            {children}
          {/* Layout UI */}
          {/* Place children where you want to render a page or nested layout */}
        </ThemeProvider>
      </body>
      <SpeedInsights />
    </html>
  )
}