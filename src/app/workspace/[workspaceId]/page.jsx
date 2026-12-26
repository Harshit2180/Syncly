"use client"

import { useGetWorkspace } from '@/features/workspaces/api/useGetWorkspace';
import { useWorkspaceId } from '@/hooks/useWorkspaceId';
import React from 'react'

const WorkspaceIdPage = () => {
    const workspaceId = useWorkspaceId();
    const { data } = useGetWorkspace({ id: workspaceId })
    return (
        <div>
            ID: {workspaceId}
        </div>
    )
}

export default WorkspaceIdPage
