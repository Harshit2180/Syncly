"use client"

import { Info, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserButton } from "@/features/auth/components/UserButton";
import { useGetWorkspace } from "@/features/workspaces/api/useGetWorkspace";
import { useWorkspaceId } from "@/hooks/useWorkspaceId";

const Toolbar = () => {
    const workspaceId = useWorkspaceId();
    const { data } = useGetWorkspace({ id: workspaceId });
    const name = data?.name ?? "";

    return (
        <nav className="flex h-14 items-center gap-3 bg-brand-dark px-3 text-white">
            <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-brand-dark">
                    {name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden truncate text-sm font-semibold md:block">{name}</span>
            </div>

            <button
                type="button"
                className="flex h-8 w-full max-w-[560px] flex-[2] items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 text-sm text-white/80 transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
                <Search className="size-4 shrink-0" />
                <span className="truncate">Search {name}</span>
            </button>

            <div className="flex flex-1 items-center justify-end gap-2">
                <Button variant="ghost" size="icon" aria-label="Workspace info" className="size-8 text-white hover:bg-white/15 hover:text-white">
                    <Info className="size-5" />
                </Button>
                <UserButton />
            </div>
        </nav>
    );
};

export default Toolbar;