"use client"

import React from 'react'
import Toolbar from './Toolbar'

const WorkspaceIdLayout = ({ children }) => {
    return (
        <div className="h-full" >
            <Toolbar />
            {children}
        </div>
    )
}

export default WorkspaceIdLayout
