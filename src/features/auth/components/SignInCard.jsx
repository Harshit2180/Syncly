"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useConvexAuth } from "convex/react"
import { useSignInWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react"
import { useSignInWithGithub } from "@convex-dev/auth/methods/github/react"
import { FaGithub } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { api } from "../../../../convex/_generated/api"

const messages = {
    USER_NOT_FOUND: "No account exists with this email",
    INVALID_CREDENTIALS: "Incorrect email or password",
    PASSWORD_TOO_SHORT: "Password must be at least 10 characters",
    RATE_LIMITED: "Too many attempts. Please try again later",
}

export const SignInCard = ({ setState }) => {
    const router = useRouter()
    const { isAuthenticated } = useConvexAuth()
    const { signIn, pending } = useSignInWithUsernamePassword(api.auth)
    const { signIn: signInWithGithub } = useSignInWithGithub(api.auth)

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    useEffect(() => {
        if (isAuthenticated) router.replace("/")
    }, [isAuthenticated, router])

    const onSubmit = async (e) => {
        e.preventDefault()
        setError("")

        const result = await signIn({ username: email, password })
        if (result.status !== "complete") {
            setError(messages[result.userError.error] ?? "Something went wrong")
        }
    }

    return (
        <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-0">
                <CardTitle>Login to continue</CardTitle>
                <CardDescription>Use your email or another service to continue</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 px-0 pb-0">
                <form onSubmit={onSubmit} className="space-y-2.5">
                    <Input disabled={pending} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" autoComplete="email" required />
                    <Input disabled={pending} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" autoComplete="current-password" required />
                    {error && <p className="text-sm text-destructive">{error}</p>}
                    <Button type="submit" className="w-full" size="lg" disabled={pending}>Continue</Button>
                </form>
                <Separator />
                <div className="flex flex-col gap-y-2.5">
                    <Button disabled variant="outline" size="lg" className="w-full relative">
                        <FcGoogle className="size-5 absolute top-2 left-2.5" /> Continue with Google
                    </Button>
                    <Button disabled={pending} onClick={() => signInWithGithub()} variant="outline" size="lg" className="w-full relative">
                        <FaGithub className="size-5 absolute top-2 left-2.5" /> Continue with Github
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Don't have an account?{" "}
                    <span onClick={() => setState("signUp")} className="text-sky-700 hover:underline cursor-pointer">Sign up</span>
                </p>
            </CardContent>
        </Card>
    )
}