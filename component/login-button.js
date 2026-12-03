'use client'

import { signOut } from "next-auth/react"

export function LoginButton() {
    return (
        <button onClick={() => signOut({ redirectTo: "/" })} className="profile-link signout">
            Sign Out
        </button>
    )
}