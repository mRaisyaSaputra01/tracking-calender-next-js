import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import prisma from "@/libs/prisma"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT,
            clientSecret: process.env.GOOGLE_SECRET
        })
    ],

    callbacks: {
        authorized: async ({ auth }) => {
            return !!auth?.user
        },

        async signIn({ user }) {
            if (!user.email) return false

            await prisma.users.upsert({
                where: { email: user.email },
                update: {},
                create: { email: user.email }
            })
            return true
        },

        async jwt({ token, user }) {
            if (user?.email) { // User is available during sign-in
                const dbUser = await prisma.users.findUnique({
                    where: { email: user.email },
                    select: { id: true }
                })
                if (dbUser) {
                    token.id = dbUser.id
                }
            }
            return token
        },
        async session({ session, token }) {
            session.user.id = token.id
            return session
        },
    }

})