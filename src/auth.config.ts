import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { signInService } from "./services/service-auth";
// biome-ignore lint/correctness/noUnusedImports: <explanation>
import { JWT } from "next-auth/jwt";

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    /** The user's role */
    user: {
      StudentId?: number;
      LastOrderId?: number;
      Name?: string | null;
      Token?: string | null;
      CustomerId?: string | null;
      StudentAddress?: UserAddress[];
    };
  }
}

export default {
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials;

        if (typeof email === "string" && typeof password === "string") {
          const response = await signInService({ email, password });

          console.log(response)

          return { ...response };
        }

        return {};
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.user = user;
      }
      return token;
    },
    async session({ session, token, user }) {
      return {
        ...session,

        user: {
          ...session.user,
          ...token.user,
          Token: token.user?.Token,
          Name: token.user?.Name,
          CustomerId: token.user?.CustomerId,
          StudentId: token.user?.StudentId,
          StudentAddress: token.user?.StudentAddress,
        },
      };
    },
    async authorized({ auth }) {
      return !!auth;
    },
  },
  trustHost: true,
} satisfies NextAuthConfig;
