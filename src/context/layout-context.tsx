"use client";

import React, { createContext, useContext } from 'react';

interface LayoutContextType {
    setUpgradeModalOpen: (open: boolean) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({
    children,
    setUpgradeModalOpen
}: {
    children: React.ReactNode;
    setUpgradeModalOpen: (open: boolean) => void;
}) {
    return (
        <LayoutContext.Provider value={{ setUpgradeModalOpen }}>
            {children}
        </LayoutContext.Provider>
    );
}

export function useLayout() {
    const context = useContext(LayoutContext);
    if (context === undefined) {
        throw new Error('useLayout must be used within a LayoutProvider');
    }
    return context;
}
