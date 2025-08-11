
"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// 1. Define the shape of the context's value
interface SidebarContextType {
  isSidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSidebar: () => void;
}

// 2. Create the context with an initial value of undefined
const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// 3. Create the Provider component
export const SidebarProvider = ({ children }: { children: ReactNode }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  const value = { isSidebarOpen, setSidebarOpen, toggleSidebar };

  // Using React.createElement to avoid JSX parsing issues in .ts file
  return React.createElement(SidebarContext.Provider, { value: value }, children);
};

// 4. Create the custom hook to consume the context
export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};
