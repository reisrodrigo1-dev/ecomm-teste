import type { NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { signInService } from "./services/service-auth"

export default {
    providers: [Credentials({
        name: "Credentials",
        credentials: {
            email: { label: "Email", type: "text" },
            password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
            const { email, password } = credentials
            if (typeof email === 'string' && typeof password === 'string') {
                const response = await signInService({ email, password })
                return { ...response }
            }

            return {}
        },
    })],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.user = user
            }
            return token
        },
        async session({ session, token }) {
            return {
                ...session,

                user: {
                    ...session.user,
                    ...token.user,
                    Token: token.user?.Token,
                    Name: token.user?.Name,
                    CustomerId: token.user?.CustomerId,
                    StudentId: token.user?.StudentId,
                },
            }
        },
        async authorized({ auth }) {
            return !!auth
        },
    }

} satisfies NextAuthConfig