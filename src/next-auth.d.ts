import NextAuth from "next-auth"
import { JWT } from 'next-auth/jwt'

declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
     */
    interface User {
        StudentId?: number
        LastOrderId?: number
        Name?: string | null
        Token?: string | null
        CustomerId?: string | null
        StudentAddress?: string
    }

    interface Session {
        user: {
            StudentId?: number
            LastOrderId?: number
            Name?: string | null
            Token?: string | null
            CustomerId?: string | null
            StudentAddress?: string | null
        }
    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** The user's role */
        user: {
            StudentId?: number
            LastOrderId?: number
            Name?: string | null
            Token?: string | null
            CustomerId?: string | null
            StudentAddress?: string | null
        }
    }
}