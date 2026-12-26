"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateWorkspace } from "../api/useCreateWorkspace";
import { useCreateWorkspaceModal } from "../store/useCreateWorkspaceModal";

export const CreateWorkspaceModal = () => {
    const [open, setOpen] = useCreateWorkspaceModal();
    const [name, setName] = useState("");
    const router = useRouter();
    const { mutate, isPending } = useCreateWorkspace();

    const trimmed = name.trim();
    const initial = trimmed.charAt(0).toUpperCase() || "?";

    const handleOpenChange = (next) => {
        if (isPending) return;
        setOpen(next);
        if (!next) setName("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (trimmed.length < 3) return;

        mutate({ name: trimmed }, {
            onSuccess(id) {
                toast.success("Workspace created");
                setOpen(false);
                setName("");
                router.push(`/workspace/${id}`);
            },
            onError() {
                toast.error("Couldn't create the workspace. Try again.");
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
                {/* Live preview of the new workspace */}
                <div className="flex items-center gap-3 bg-brand-dark px-6 py-6 text-white">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white text-2xl font-bold text-brand-dark">
                        {initial}
                    </div>
                    <p className="min-w-0 truncate text-lg font-semibold">
                        {trimmed || "Your workspace"}
                    </p>
                </div>

                <div className="space-y-5 p-6">
                    <DialogHeader className="text-left">
                        <DialogTitle className="text-xl">Create a workspace</DialogTitle>
                        <DialogDescription>
                            This is where your team will talk. Use your company or team name.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label htmlFor="workspace-name" className="text-sm font-medium">Workspace name</label>
                            <Input
                                id="workspace-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isPending}
                                required
                                autoFocus
                                minLength={3}
                                maxLength={50}
                                placeholder="e.g. Acme Design"
                                className="h-11"
                            />
                            <p className="text-xs text-muted-foreground">3 to 50 characters ({name.length}/50)</p>
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="ghost" disabled={isPending} onClick={() => handleOpenChange(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isPending || trimmed.length < 3} className="bg-[#481389] text-white hover:bg-brand">
                                {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                                Create workspace
                            </Button>
                        </div>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
};