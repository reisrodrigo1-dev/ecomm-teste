import { env } from "@/env"

interface APISignInSchema {
    email: string
    password: string
}

const signIn = async ({ email, password }: APISignInSchema) => {
    return await fetch(`${env.API_ECOMM_PREFIX}/api/studentlogin`, {
        method: "POST",
        body: new URLSearchParams({
            email,
            password,
        }),
    })
}

export { signIn }
