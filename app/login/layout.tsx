import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function LoginDraft({ children }: { children: React.ReactNode }) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (session) {
        redirect("/home")
    } else {
        return (
            <div>
                {children}
            </div>
        )
    }

}