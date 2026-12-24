"use client"

import { useRouter } from "next/navigation"
import { useSignUpWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react"
import { useSignInWithGithub } from "@convex-dev/auth/methods/github/react"
import { api } from "../../../../convex/_generated/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import { FaGithub } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"

export const SignUpCard = ({ setState }) => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const router = useRouter()
    const { signUp, pending } = useSignUpWithUsernamePassword(api.auth)
    const { signIn: signInWithGithub } = useSignInWithGithub(api.auth)
    const [error, setError] = useState("")

    const messages = {
        USERNAME_TAKEN: "An account with this email already exists",
        PASSWORD_TOO_SHORT: "Password must be at least 10 characters",
        PASSWORD_TOO_COMMON: "Choose a less common password",
    }

    const onSubmit = async (e) => {
        e.preventDefault()
        setError("")
        if (password !== confirmPassword) return setError("Passwords don't match")

        const result = await signUp({ username: email, password })
        if (result.status === "complete") router.replace("/")
        else setError(messages[result.userError.error] ?? "Something went wrong")
    }

    return (
        <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-0">
                <CardTitle>
                    Sign up to continue
                </CardTitle>
                <CardDescription>
                    Use your email or another service to continue
                </CardDescription>
            </CardHeader>
            <CardContent onSubmit={onSubmit} className="space-y-5 px-0 pb-0">
                <form className="space-y-2.5">
                    <Input disabled={pending} value={email} onChange={(e) => { setEmail(e.target.value) }} placeholder="Email" type="email" required />
                    <Input disabled={pending} value={password} onChange={(e) => { setPassword(e.target.value) }} placeholder="Password" type="password" required />
                    <Input disabled={pending} value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value) }} placeholder="Confirm password" type="password" required />
                    {error && <p className="text-sm text-destructive">{error}</p>}
                    <Button type="submit" className="w-full" size="lg" disabled={pending}>Continue</Button>
                </form>
                <Separator />
                <div className="flex flex-col gap-y-2.5">
                    <Button disabled={false} onClick={() => signInWithGithub()} variant="outline" size="lg" className="w-full relative" ><FcGoogle className="size-5 absolute top-2 left-2.5" /> Continue with Google</Button>
                    <Button disabled={true} onClick={() => { }} variant="outline" size="lg" className="w-full relative" ><FaGithub className="size-5 absolute top-2 left-2.5" /> Continue with Github</Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Already have an account? <span onClick={() => setState("signIn")} className="text-sky-700 hover:underline cursor-pointer">Sign in</span>
                </p>
            </CardContent>
        </Card>
    )
}