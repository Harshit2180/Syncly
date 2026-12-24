"use client"

import { useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { signOut } = useAuthActions()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.replace("/auth")
  }

  return (
    <div>
      Logged in
      <Button onClick={handleSignOut}>Sign out</Button>
    </div>
  )
}