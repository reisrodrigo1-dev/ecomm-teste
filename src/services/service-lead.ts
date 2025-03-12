'use server'

import { env } from "@/env"
import serviceSession from "./service-session"

const captureLeadService = async ({ SKU }: { SKU: string }) => {
    const session = await serviceSession()

    if (!session) return

    await fetch(`${env.API_ECOMM_PREFIX}/LeadCapture`, {
        method: "POST",
        headers: { Authorization: `Bearer ${session?.user?.Token}` },
        body: JSON.stringify({
            StudentId: session?.user?.StudentId,
            SKU
        })
    })


}

export { captureLeadService }