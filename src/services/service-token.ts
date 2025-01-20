import { env } from "@/env"

const getToken = async () => {
    const res = await fetch(`${env.API_ECOMM_PREFIX}/api/login`, {
        method: "POST",
        body: JSON.stringify({
            Email: "lucas.martins@meucurso.com.br",
            Password: "M3ucUrc0@5yEAp1",
        }),
        headers: {
            "Content-Type": "application/json",
        },
        cache: "force-cache",
    })

    const data = await res.json()
    return data.Token as string
}

export { getToken }