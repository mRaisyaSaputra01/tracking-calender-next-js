import '../globals.css'

import ProfileButton from "@/component/profile-button"
import ThemeButton from "@/component/theme-button"
import SessionProviderWrapper from "@/component/session-provider"
import { auth } from "@/auth"


export default async function DashboardLayout({ children }) {
  const session = await auth()

  return (
    <>
        <SessionProviderWrapper>
          <div className="app">

            <div className="header">

              <h2>Tracking Calendar</h2>
              <div className="navbar-btn">
                <ThemeButton />
              </div>
              <ProfileButton session={session} />

            </div>
            {children}
          </div>
          {/* Layout UI */}
          {/* Place children where you want to render a page or nested layout */}
        </SessionProviderWrapper>
    </>
  )
}