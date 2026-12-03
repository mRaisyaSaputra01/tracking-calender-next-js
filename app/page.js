import { signIn, signOut, auth } from "@/auth"

export default async function SignIn() {
  const session = await auth()
  console.log("session", session)
  return (
    <>
      <form
        action={async () => {
          "use server"
          await signIn("google", { redirectTo: "/dashboard" })
        }}
      >
        <button type="submit">Signin with Google</button>
      </form>

      <form
        action={async () => {
          "use server"
          await signOut("google")
        }}
      >
        <button type="submit">Sign Out</button>
      </form>
    </>
  )
}
// http://localhost:3000
// https://tracking-calender-next-js.vercel.app

// http://localhost:3000/api/auth/callback/google
// https://tracking-calender-next-js.vercel.app/api/auth/callback/google